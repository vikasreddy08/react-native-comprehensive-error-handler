# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-XX

### Added
- Initial release
- GlobalErrorBoundary component
- Multi-engine promise rejection tracking (Hermes, JSC, Web)
- Default fallback UI component
- TypeScript support with full type definitions
- Comprehensive documentation
- Zero dependencies (peer dependencies only)

### Features
- Catch render errors via Error Boundary
- Catch synchronous errors via ErrorUtils
- Catch asynchronous errors via Promise Rejection Tracker
- Configurable error handling (enable/disable specific error types)
- Custom fallback component support
- Ref methods for programmatic error reset
- Expo compatible

