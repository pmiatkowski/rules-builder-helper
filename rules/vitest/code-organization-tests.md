## Code Organization within Tests

- **Group test setup at the top** - Place all imports, mocks setup, and global configuration at the file beginning
- **Define helper functions after setup** - Place utility functions used by tests after all setup code but before the first describe block
- **Keep test data close to tests** - Define test fixtures and mock data just before or within the describe block that uses them, not in separate files (unless genuinely reused)
- **Use constants for repeated values** - Define expected values and test data as constants at the top of describe blocks to reduce duplication
- **Separate concerns by describe blocks** - Create separate describe blocks for testing different aspects (rendering, interactions, error handling) rather than one large block