## Mocking & Spying

- **jest.mock() for Module Mocks** — Use `jest.mock()` for complete module replacement when behavior should be consistent across all tests in a file; place at top of file
- **jest.spyOn() for Selective Spying** — Use `jest.spyOn()` to spy on specific methods without replacing entire module; preserve original implementation while observing calls
- **Mock Implementation** — Define mock implementations once at file-level using `jest.mock()` with `jest.requireActual()` to preserve non-mocked exports; override in specific tests with `mockReturnValueOnce()`
- **Avoid Over-Mocking** — Mock only external dependencies (APIs, databases, file system); test real business logic to catch genuine bugs—excessive mocking creates false confidence
- **Mock Cleanup Strategy** — Use `mockClear()` to reset call count and arguments without touching implementation; use `mockReset()` to reset everything including implementation; use `mockRestore()` to revert to original
- **clearMocks Configuration** — Enable `clearMocks: true` in Jest config to automatically clear mock call history after each test without removing implementations
- **resetMocks Configuration** — Enable `resetMocks: true` in Jest config to automatically reset all mocks (calls and implementations) after each test for maximum isolation
- **restoreMocks Configuration** — Enable `restoreMocks: true` in Jest config to automatically restore all spied functions to original implementations after each test
- **Manual Mock Assertions** — Assert on mock calls using `toHaveBeenCalled()`, `toHaveBeenCalledWith()`, `toHaveBeenCalledTimes()` to verify integration behavior
- **Separate Mock Setup** — Create dedicated `__mocks__/` folders for manual mocks when multiple tests need the same complex mock behavior; import and reuse across tests