## Describe and Test Blocks

- **Use describe() for grouping** - Create describe blocks to logically group related tests for a feature, component, or function
- **Use test() or it() for individual cases** - Write individual test cases with clear descriptions using either `test()` or `it()` - pick one and use consistently
- **Keep describe nesting reasonable** - Limit describe block nesting to 3-4 levels maximum for maintainability; deeply nested structures become hard to navigate
- **Name describe blocks after subjects** - Name describe blocks after the unit being tested (e.g., `describe('UserValidator')` or `describe('Button Component')`)
- **Use hierarchical describe naming** - Structure nested describes like a path (e.g., outer: "User API", inner: "GET /users", inner: "with valid ID")