## Cleanup & Test Isolation

- **Automatic cleanup is default** — Modern React Testing Library automatically cleans up after each test; manual `cleanup()` calls are rarely necessary
- **Use afterEach for side effect cleanup** — Call `afterEach(() => cleanup())` explicitly only if using older versions or custom test runners
- **Reset timers after time-dependent tests** — Call `jest.clearAllTimers()` or `jest.useRealTimers()` in `afterEach` if tests use `jest.useFakeTimers()`
- **Prevent memory leaks** — Unclean component unmounting between tests causes memory leaks; ensure cleanup runs even if tests fail
- **Clear mock implementations after tests** — Reset mock implementations in `afterEach` to prevent mocks from one test affecting others