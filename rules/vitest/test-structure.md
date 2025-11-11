## Test Structure and AAA Pattern

- **Follow Arrange-Act-Assert (AAA) pattern** - Structure every test with three clear phases: Arrange (setup test data/mocks), Act (execute the function under test), Assert (verify the results)
- **Keep tests focused and single-purpose** - Each test should verify one specific behavior or assertion; avoid testing multiple unrelated behaviors in one test
- **Use beforeEach for common setup** - Place shared setup logic in `beforeEach` hooks to avoid code duplication across tests in the same describe block
- **Implement cleanup with teardown** - Always clean up resources (close connections, reset timers, clear mocks) in `afterEach` hooks or return cleanup functions from setup hooks
- **Group assertions logically** - If a test has multiple related assertions, keep them together and group them by what aspect of behavior they verify
- **Use nested describe blocks for related tests** - Create describe blocks within describe blocks to organize tests into logical sub-groups (e.g., describe rendering, interactions, error handling separately)