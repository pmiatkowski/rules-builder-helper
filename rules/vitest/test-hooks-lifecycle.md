## Test Hooks and Lifecycle

- **Use beforeEach for per-test setup** - Run setup code before each individual test with `beforeEach()` to ensure clean state and avoid cross-test contamination
- **Use beforeAll for one-time setup** - Use `beforeAll()` for expensive setup operations that only need to run once for all tests in a suite (e.g., initializing a test database)
- **Use afterEach for per-test cleanup** - Clean up after each test with `afterEach()` to reset mocks, clear timers, close connections, etc.
- **Use afterAll for final cleanup** - Use `afterAll()` to clean up resources initialized in `beforeAll()` (e.g., close test database connections)
- **Return cleanup functions from hooks** - In Vitest, hooks like `beforeEach()` can return cleanup functions that run automatically after the test
- **Set reasonable timeout values** - Pass timeout parameters to hooks if they perform async operations that may exceed default timeouts: `beforeEach(async () => {...}, 5000)`
- **Don't share state between tests** - Avoid modifying shared variables in tests; always reset state in beforeEach/afterEach hooks
- **Keep hooks focused** - Each hook should perform one type of setup/teardown; avoid combining unrelated operations in the same hook