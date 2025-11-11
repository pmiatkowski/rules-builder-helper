## Test Isolation & State Management

- **Independent Tests** — Design tests so they can run in any order without affecting each other; use fixtures and fresh data in each test
- **No Shared State** — Never use test-file-level variables to share state between tests; each test should set up its own data via `beforeEach`
- **Mock Isolation** — Use `clearMocks: true`, `resetMocks: true`, `restoreMocks: true` in Jest configuration for automatic mock cleanup after each test
- **Module Isolation** — Enable `resetModules: true` in config only if tests import modules multiple times with different states; impacts performance, use cautiously
- **Data Cleanup** — Delete or reset any temporary files, database records, or global state after tests in `afterEach` hook
- **Avoid Global Variables** — Do not modify `global` object or inject test-specific values into global scope; use local variables or dependency injection instead
- **Test Order Independence** — Verify tests pass regardless of execution order; run tests with `jest --randomize` or similar to detect order dependencies