## Performance & Optimization

- **Fake Timers** — Use `jest.useFakeTimers()` to mock `setTimeout()`, `setInterval()`, and other timer functions for instant test execution without real delays
- **Timer Control** — Use `jest.advanceTimersByTime(ms)` to advance timers by specific milliseconds or `jest.runAllTimers()` to execute all pending timers immediately
- **Restore Real Timers** — Call `jest.useRealTimers()` in `afterEach` to restore real timers after fake timer tests—mixing fake and real timers causes issues
- **Clear Timers** — Use `jest.clearAllTimers()` to clear pending timers after tests to prevent state leakage
- **Parallel Execution** — Jest runs test files in parallel by default; keep tests independent to leverage parallelization and reduce total runtime
- **Watch Mode** — Use `npm test -- --watch` for rapid feedback during development; auto-reruns affected tests when files change
- **Test Timeout** — Increase timeout for slow tests using `test('...', () => {...}, 10000)` (milliseconds); default is 5000ms
- **Selective Execution** — Use `-t` flag to run specific tests by name pattern (e.g., `npm test -- -t "user creation"`) to speed up development cycle
- **Avoid Expensive Setup** — Minimize database connections, network calls, file I/O in tests; use mocks and stubs to simulate external dependencies