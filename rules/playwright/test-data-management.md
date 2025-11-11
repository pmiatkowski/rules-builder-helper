## Test Data Management

- **Use Data-Driven Testing** — Parameterize tests with external data (CSV, JSON) to validate multiple scenarios with a single test script, improving coverage and reducing duplication.
- **Use Environment Variables** — Use environment variables for configuration (base URLs, credentials, environment names) via `process.env.VARIABLE_NAME`.
- **Never Hardcode Secrets** — Store sensitive data (passwords, API keys) in environment variables or secure vaults, never in test code or version control.
- **Centralize Test Data** — Define test data in separate files or databases; load and use it in tests rather than embedding data within test logic.
- **Use beforeAll() for Data Setup** — Load large datasets once using `test.beforeAll()` instead of loading for each test to improve performance.
- **Use beforeEach() for Isolation** — Set up fresh data for each test using `beforeEach()` to maintain test independence and avoid cross-test contamination.
- **Separate Logic from Data** — Decouple test logic (what to test) from test data (values to use) to improve maintainability and scalability.