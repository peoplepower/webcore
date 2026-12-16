import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { container, WebCore } from '../src/webcore';
import type { AuthApi } from '../src/data/api/app/auth/authApi';
import type { UserAccountsApi } from '../src/data/api/app/userAccounts/userAccountsApi';
import type { AuthService } from '../src/data/services/authService';
import type { UserInformation, UserService } from '../src/data/services/userService';

const PREFIX = 'test/';
const USER_A = {resultCode: 0, user: {id: 1}, locations: [{id: 100}]} as unknown as UserInformation;
const USER_B = {resultCode: 0, user: {id: 2}, locations: [{id: 200}]} as unknown as UserInformation;

/** In-memory replacement of the browser localStorage */
function createStorage(data: Record<string, string>) {
  return {
    getItem: (key: string) => data[key] ?? null,
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
    removeItem: (key: string) => {
      delete data[key];
    },
  };
}

/** Promise that can be settled from the outside, to control when the server "responds" */
function createDeferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return {promise, resolve, reject};
}

/** Events are triggered in `setTimeout`, so let all of them be handled */
const flushEvents = () => new Promise((resolve) => setTimeout(resolve, 10));

describe('UserService: current user info', () => {
  let auth: AuthService;
  let userService: UserService;
  let getUserInformation: ReturnType<typeof vi.spyOn<UserAccountsApi, 'getUserInformation'>>;

  beforeEach(() => {
    container.clear();

    // The browser has a preserved session of the user A
    const webCore = new WebCore('prod', {
      localStoragePrefix: PREFIX,
      localStorage: createStorage({[`${PREFIX}Auth-Key`]: 'key-a'}) as any,
      logger: {console: {enabled: false}} as any,
    });

    getUserInformation = vi.spyOn(container.get<UserAccountsApi>('UserAccountsApi'), 'getUserInformation');
    vi.spyOn(container.get<AuthApi>('AuthApi'), 'loginByKey').mockImplementation(async (params) => {
      // Login logs out first. As with a real request, the response comes after the logout event is handled
      await flushEvents();
      return {
        resultCode: 0,
        key: params!.apiKey!,
        userId: 2,
        keyType: 0,
        keyExpire: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      } as any;
    });

    auth = webCore.services.auth;
    userService = webCore.services.user;
  });

  afterEach(async () => {
    await auth.logoutFromThisBrowser(); // stops the API key expiration timer
    await flushEvents();
    vi.restoreAllMocks();
    container.clear();
  });

  test('Simultaneous calls share one request, the result is cached', async () => {
    getUserInformation.mockResolvedValue(USER_A);

    const results = await Promise.all([userService.getCurrentUserInfo(), userService.getCurrentUserInfo()]);
    await flushEvents();

    expect(results).toEqual([USER_A, USER_A]);
    expect(await userService.getCurrentUserInfo()).toBe(USER_A);
    expect(getUserInformation).toHaveBeenCalledTimes(1);
  });

  describe('Failed request', () => {
    test('Next call sends a new request after a server error', async () => {
      const error = {resultCode: 1};
      getUserInformation.mockRejectedValueOnce(error).mockResolvedValue(USER_A);

      await expect(userService.getCurrentUserInfo()).rejects.toBe(error);

      expect(await userService.getCurrentUserInfo()).toBe(USER_A);
      expect(getUserInformation).toHaveBeenCalledTimes(2);
    });

    test('Another user can log in after the preserved session has expired', async () => {
      const error = {resultCode: 2};
      getUserInformation
        .mockImplementationOnce(async () => {
          await auth.logoutFromThisBrowser(); // this is what AuthInterceptor does on `resultCode: 2`
          throw error;
        })
        .mockResolvedValue(USER_B);

      await expect(userService.getCurrentUserInfo()).rejects.toBe(error);
      expect(auth.isAuthenticated()).toBe(false);
      await flushEvents();

      await auth.loginByKey('key-b');

      expect(await userService.getCurrentUserInfo()).toBe(USER_B);
    });
  });

  describe('Logout while the request is running', () => {
    let requestA: ReturnType<typeof createDeferred<UserInformation>>;
    let resultA: Promise<UserInformation>;
    let updates: (UserInformation | undefined)[];

    beforeEach(async () => {
      requestA = createDeferred<UserInformation>();
      getUserInformation.mockReturnValueOnce(requestA.promise).mockResolvedValue(USER_B);

      updates = [];
      userService.onCurrentUserInfoUpdated.on((userInfo) => updates.push(userInfo));

      resultA = userService.getCurrentUserInfo();
      await flushEvents(); // the request has been sent

      await auth.logoutFromThisBrowser();
      await flushEvents();
    });

    test('Next user does not get the data of the previous one', async () => {
      await auth.loginByKey('key-b');
      const resultB = userService.getCurrentUserInfo();
      await flushEvents();

      // The response for the user A comes last
      requestA.resolve(USER_A);
      await resultA;
      await flushEvents();

      expect(await resultB).toBe(USER_B);
      expect(await userService.getCurrentUserInfo()).toBe(USER_B);
      expect(updates).not.toContain(USER_A);
      expect(updates.at(-1)).toBe(USER_B);
    });

    test('Late failure does not affect the request of the next user', async () => {
      const requestB = createDeferred<UserInformation>();
      getUserInformation.mockReset().mockReturnValue(requestB.promise);
      await auth.loginByKey('key-b');
      const resultB = userService.getCurrentUserInfo();
      await flushEvents();

      requestA.reject({resultCode: 2});
      await expect(resultA).rejects.toEqual({resultCode: 2});

      // The request of the user B is still running and shared
      const sameResultB = userService.getCurrentUserInfo();
      requestB.resolve(USER_B);

      expect(await Promise.all([resultB, sameResultB])).toEqual([USER_B, USER_B]);
      await flushEvents();

      // The response for the user B is cached and published
      expect(await userService.getCurrentUserInfo()).toBe(USER_B);
      expect(updates.at(-1)).toBe(USER_B);
      expect(getUserInformation).toHaveBeenCalledTimes(1);
    });

    test('Late response does not restore the user after logout', async () => {
      requestA.resolve(USER_A);
      await resultA;
      await flushEvents();

      expect(updates).toEqual([undefined]);
    });
  });
});
