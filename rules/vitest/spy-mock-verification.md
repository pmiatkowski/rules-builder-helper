## Spy and Mock Function Verification

- **Verify function was called** - Use `toHaveBeenCalled()` to verify a mocked function was invoked
- **Verify call count** - Use `toHaveBeenCalledTimes(n)` to ensure functions are called the expected number of times
- **Verify call arguments** - Use `toHaveBeenCalledWith(args)` to verify mocked functions received correct parameters
- **Inspect all calls** - Use `mock.calls` array when you need to verify specific details about each invocation
- **Check for resolved calls** - Use `toHaveResolved()` and `toHaveResolvedTimes()` for async mock functions to verify they successfully resolved
- **Clear between tests** - Always `vi.clearAllMocks()` in beforeEach to ensure mock state doesn't leak between tests