## Mocking and Stubbing

- **Prefer vi.mock() over vi.spyOn()** - Use module-level mocking with `vi.mock()` for cleaner, more maintainable tests (though vi.spyOn() works for partial mocking when needed)
- **Mock at the top of the file** - Place all `vi.mock()` calls at the beginning of test files (they're hoisted) to make mocked dependencies explicit and visible
- **Store mocks in __mocks__ directory** - Create `__mocks__/[moduleName].ts` files for frequently mocked modules to enable auto-mocking and reuse across tests
- **Implement realistic mock returns** - Mock functions should return realistic data structures matching the actual API/module contract, not simplified dummy data
- **Clear mocks between tests** - Call `vi.clearAllMocks()` in `beforeEach` hooks to reset mock call counts and ensure test isolation
- **Use mockResolvedValue for async mocks** - For mocking functions returning promises, use `.mockResolvedValue()` instead of `.mockReturnValue()` for proper async handling
- **Document mock factory logic** - When creating mock factories with `vi.mock(path, () => {...})`, add clear comments explaining what's being mocked and why
- **Avoid partial mocking when possible** - Don't use `vi.spyOn()` on mostly-mocked modules; use full module mocking instead for better test reliability
- **Use vi.hoisted() for conditional setup** - When needing to reference setup code inside `vi.mock()` callbacks, use `vi.hoisted()` to ensure variables are available
- **Be cautious with ghost methods** - Avoid creating non-existent mock exports (ghost methods) as they break encapsulation and indicate design issues; refactor the code instead