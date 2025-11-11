## Coverage and Performance

- **Aim for meaningful coverage, not 100%** - Don't chase 100% coverage; focus on testing important business logic and edge cases instead
- **Use coverage reports strategically** - Run coverage reports to identify untested code paths, but review the results intelligently
- **Install coverage provider** - Use `@vitest/coverage-v8` or `@vitest/coverage-istanbul` for generating coverage reports
- **Configure coverage thresholds** - Set appropriate global and file-specific thresholds in Vitest config to enforce minimum coverage standards
- **Exclude generated/boilerplate code from coverage** - Use `coverage.exclude` to ignore generated files, test utilities, and non-critical code from coverage calculations
- **Test performance-critical code thoroughly** - Allocate more test coverage for performance-sensitive functions even if it means less coverage elsewhere
- **Use test.only() sparingly in development** - Use `test.only()` to focus on one test during development, but never commit it to the repository
- **Use test.skip() for known failures** - Temporarily skip broken tests with `test.skip()` while fixing issues, but remove the skip once fixed