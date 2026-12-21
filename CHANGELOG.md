# Changelog

All notable changes to WebCore SDK will be documented in this file.

The format is based on [Keep a Changelog],
and this project adheres to [Semantic Versioning].

## [Unreleased]
-

## [3.4.6] - 2026-12-21

### Changed
- Add sub-locations history method.
- Security update for vulnerable dependencies.

## [3.4.5] - 2026-12-16

### Fixed
- Expired account authentication error handling.

## [3.4.4] - 2026-12-04

### Changed
- Security update to PNPM v12.23.0
- Event subscriptions service improvements (push notifications).

## [3.4.3] - 2026-11-05

### Changed
- Server settings responses and paramaters.

## [3.4.2] - 2026-11-03

### Added
- Event subscriptions (push notifications) APIs
- Sub-locations history API

### Changed
- Security update to PNPM v12.15.0

## [3.4.1] - 2026-10-23

### Changed
- Security update to Node.js v22.23.4.

## [3.4.0] - 2026-10-13

### Added
- Escalations APIs, WebSocket and services.
- Escalations bindings to narratives and notifications.
- Staff user authentication.

### Changed
- Narratives and location states moved to `locationEvents` namespace.
- Dependencies updated for security and performance improvements.

## [3.3.2] - 2026-08-20

### Added
- Files service `getPublicMedia` method to get branded public media (logo) URLs

## [3.3.1] - 2026-07-31

### Deprecated
- Remove bot notifications and notification groups

## [3.3.0] - 2026-07-16

### Added
- Support zone relationship for devices
- Add bot notifications and notification groups

### Deprecated
- Remove deprecated notification users functionality

## [3.2.1] - 2026-06-11

### Changed
- Update axios to address security vulnerabilities

## [3.2.0] - 2026-05-27

### Changed
- Updated dependencies for security and performance improvements

### Deprecated
- Remove deprecated `anonymous` user parameter

## [3.1.8] - 2026-05-14

### Changed
- PNPM updated to version 11.1.3 for security
- NodeJS updated to version 22.22.3

### Added
- Register and Unregister for [Push Notifications API](https://sboxall.peoplepowerco.com/cloud/apidocs/cloud.html#tag/User-Communications/operation/Register%20App%20for%20Push%20Notifications)

## [3.1.7] - 2026-05-14

### Changed
- Migration to Vite 8 and Rolldown
- Security update for GH Actions and packages

## [3.1.6] - 2026-03-31

### Fixed
- Types fixed for the [Narratives API](https://sboxall.peoplepowerco.com/cloud/apidocs/cloud.html#tag/Locations/operation/Get%20Narratives) parameters

## [3.1.5] - 2026-03-30

### Added
- Added Get External Parameters API

## [3.1.4] - 2026-03-14

### Changed
- User role types updated

## [3.1.3] - 2026-03-11

### Deprecated
- Remove unused `connections` state

## [3.1.2] - 2026-03-06

### Fixed
- Set package type to CommonJS (default) for compatibility

## [3.1.1] - 2026-03-04

### Added
- Location `connections` state notation

### Fixed
- Removed duplicates in [Survey Answers API](https://sboxall.peoplepowerco.com/cloud/apidocs/cloud.html#tag/Questions/operation/Get%20Survey%20Answers) response

## [3.1.0] - 2026-03-02

### Added
- Vitest for build output testing as `test:build` script

### Changed
- NodeJS updated to version 20.19.6
- Build system now using Vite (Rollup)
- GitHub Actions step for `test:build` in `dev` branch

<!-- Links -->
[keep a changelog]: https://keepachangelog.com/en/1.0.0/
[semantic versioning]: https://semver.org/spec/v2.0.0.html

<!-- Versions -->
[unreleased]: https://github.com/peoplepower/webcore/compare/3.4.6...HEAD
[3.4.6]: https://github.com/peoplepower/webcore/compare/3.4.5..3.4.6
[3.4.5]: https://github.com/peoplepower/webcore/compare/3.4.4..3.4.5
[3.4.4]: https://github.com/peoplepower/webcore/compare/3.4.3..3.4.4
[3.4.3]: https://github.com/peoplepower/webcore/compare/3.4.2..3.4.3
[3.4.2]: https://github.com/peoplepower/webcore/compare/3.4.1..3.4.2
[3.4.1]: https://github.com/peoplepower/webcore/compare/3.4.0..3.4.1
[3.4.0]: https://github.com/peoplepower/webcore/compare/3.3.2..3.4.0
[3.3.2]: https://github.com/peoplepower/webcore/compare/3.3.1..3.3.2
[3.3.1]: https://github.com/peoplepower/webcore/compare/3.3.0..3.3.1
[3.3.0]: https://github.com/peoplepower/webcore/compare/3.2.1..3.3.0
[3.2.1]: https://github.com/peoplepower/webcore/compare/3.2.0..3.2.1
[3.2.0]: https://github.com/peoplepower/webcore/compare/3.1.8..3.2.0
[3.1.8]: https://github.com/peoplepower/webcore/compare/3.1.7..3.1.8
[3.1.7]: https://github.com/peoplepower/webcore/compare/3.1.6..3.1.7
[3.1.6]: https://github.com/peoplepower/webcore/compare/3.1.5..3.1.6
[3.1.5]: https://github.com/peoplepower/webcore/compare/3.1.4..3.1.5
[3.1.4]: https://github.com/peoplepower/webcore/compare/3.1.3..3.1.4
[3.1.3]: https://github.com/peoplepower/webcore/compare/3.1.2..3.1.3
[3.1.2]: https://github.com/peoplepower/webcore/compare/3.1.1..3.1.2
[3.1.1]: https://github.com/peoplepower/webcore/compare/3.1.0...3.1.1
[3.1.0]: https://github.com/peoplepower/webcore/releases/tag/3.1.0
