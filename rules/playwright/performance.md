## Performance and Resource Management

- **Configure Parallel Workers** — Configure `workers: 4` or higher in CI to run tests concurrently; balance between performance and resource constraints.
- **Manage Worker Configuration** — Set `workers: process.env.CI ? 4 : undefined` to use default workers locally but explicit count in CI.
- **Manage Test Timeouts** — Set granular timeouts: global timeout for overall test execution, `expect.timeout` for assertions.
- **Implement Resource Cleanup** — Implement proper teardown in `afterEach()` or fixtures to close pages, contexts, and clear resources.
- **Avoid Resource Leaks** — Always close browser contexts and pages explicitly when not using fixtures; fixtures auto-cleanup.
- **Use API Mocking for Efficiency** — Use `page.route()` to mock API responses instead of relying on real backend services; improves speed and reliability.