## Async Testing and Promises

- **Always await async operations** - Use `async/await` syntax in test functions and always `await` async operations to ensure tests wait for completion
- **Use .resolves for successful promises** - Use `.resolves` matcher to unwrap and assert values from successfully resolved promises (e.g., `await expect(promise()).resolves.toBe(value)`)
- **Use .rejects for failed promises** - Use `.rejects` matcher to unwrap and assert errors from rejected promises (e.g., `await expect(promise()).rejects.toThrow()`)
- **Verify assertion execution** - Use `expect.assertions(count)` or `expect.hasAssertions()` in tests with callbacks to verify that assertions inside callbacks actually ran
- **Handle async timeouts appropriately** - Set appropriate timeouts for async tests that might take longer; use the optional timeout parameter: `test('name', async () => {...}, 10000)`
- **Return promises explicitly** - If not using async/await, explicitly return promises from test functions so Vitest waits for them to resolve