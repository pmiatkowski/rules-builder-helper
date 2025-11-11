## Assertions and Matchers

- **Use specific matchers** - Choose matchers that clearly express what you're testing (e.g., `toContain()` instead of checking length, `toBeDefined()` for existence checks)
- **Avoid overly broad matchers** - Don't use `toBeTruthy()` or `toBeFalsy()` when more specific matchers exist; these hide the actual expected value
- **Use toEqual for object comparison** - Use `toEqual()` for comparing plain objects and arrays (deep equality), not `toBe()` which checks reference equality
- **Use toBe for primitives** - Use `toBe()` for primitive values (strings, numbers, booleans) where reference equality is appropriate
- **Chain matchers for readability** - Use chainable matchers for complex assertions (e.g., `expect(fn).toHaveBeenCalledWith(expect.objectContaining({...}))`)
- **Use .not for negative assertions** - Use `.not` modifier for testing that something didn't happen (e.g., `expect(spy).not.toHaveBeenCalled()`)
- **Be explicit with error expectations** - When testing thrown errors, specify the error message or type (e.g., `expect(() => fn()).toThrow('specific error')`), not just `toThrow()`
- **Test error objects thoroughly** - For async error handling, verify both error type and message: `expect(promise()).rejects.toThrow(CustomError)`