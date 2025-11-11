## Async Testing Patterns

- **Prefer `findBy` over `waitFor` for element appearance** — Use `screen.findByRole()` or `screen.findByText()` when expecting elements to appear asynchronously
- **Use `waitFor` for complex async conditions** — Apply `waitFor` when you need to wait for multiple state changes or non-trivial conditions beyond simple element appearance
- **Never use arbitrary `setTimeout` delays** — Avoid hardcoded timeouts; let `findBy` and `waitFor` handle timing automatically for more reliable tests
- **Properly await async queries** — Always `await` `findBy` queries and `waitFor` calls; they return Promises and must be awaited
- **Clean up async operations** — Ensure API mocks and timers are cleaned up in afterEach hooks to prevent test pollution and false failures
- **Use Mock Service Worker for API calls** — Intercept and mock HTTP requests at the network level rather than mocking fetch directly for more realistic testing