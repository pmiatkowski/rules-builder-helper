## Maintainability Best Practices

- **Keep tests readable first** - Write tests as documentation; future developers (including yourself) should understand test intent quickly
- **Don't repeat assertions across tests** - If the same assertion appears in multiple tests, consolidate using shared setup or helper functions
- **Document complex test setup** - Add comments explaining non-obvious setup logic or why specific mocking strategies were chosen
- **Use type-safe test utilities** - Create well-typed helper functions for common testing operations (e.g., factory functions for creating test objects)
- **Avoid conditional test logic** - Never put if/else logic inside tests; each test path should be explicit in its own test case
- **Keep tests independent** - Tests should pass or fail independently; don't depend on test execution order
- **Use descriptive variable names** - In tests, use clear names like `expectedUser` or `mockDatabaseError` instead of generic `data` or `error`