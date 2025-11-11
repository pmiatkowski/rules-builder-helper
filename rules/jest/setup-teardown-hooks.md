## Setup and Teardown Hooks

- **beforeEach vs. beforeAll** — Use `beforeEach` for per-test setup (recommended) to ensure clean state for every test; use `beforeAll` only for expensive one-time setup (database connection, etc.)
- **afterEach vs. afterAll** — Use `afterEach` to clean up test artifacts, clear mocks, reset state after each test; use `afterAll` to teardown shared resources created in `beforeAll`
- **Scoping of Hooks** — Hooks declared at file-level apply to all tests; hooks within `describe` blocks apply only to tests within that block—leverage for targeted setup/teardown
- **Order of Execution** — Jest executes hooks in declaration order; `afterEach` hooks run in reverse order of declaration to mirror setup (respect dependencies)
- **Reset Mocks in Hooks** — Call `jest.clearAllMocks()`, `jest.resetAllMocks()`, or `jest.restoreAllMocks()` in `beforeEach` or `afterEach` to prevent mock state leakage between tests
- **Avoid Side Effects** — Never leave timers, intervals, network requests, or file handles open after tests; always clean up in `afterEach` or `afterAll`
- **Async Setup/Teardown** — If hooks perform async operations, declare them as `async` and ensure Jest waits for completion before running tests
- **Simple Setup Pattern** — Keep `beforeEach` and `afterEach` focused on single concerns; extract complex setup into helper functions to maintain readability