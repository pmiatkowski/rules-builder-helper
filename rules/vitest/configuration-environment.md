## Configuration and Environment

- **Configure test environment** - Specify environment in Vitest config (e.g., `environment: 'jsdom'` for browser-like DOM APIs)
- **Set up globals properly** - Configure `globals: true` in Vitest config if using globally imported test functions like `describe`, `test`, `expect`
- **Create setup files** - Use `setupFiles` in Vitest config for global test setup (importing test utilities, configuring libraries) that applies to all tests
- **Exclude non-test files** - Configure `exclude` patterns to prevent Vitest from running non-test files as tests
- **Set reasonable test timeout** - Configure default and per-test timeouts appropriately for your application's needs
- **Use consistent configuration** - Document Vitest configuration choices in the project so all developers use the same testing setup