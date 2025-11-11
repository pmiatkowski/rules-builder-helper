## Continuous Integration and Environment

- **Use CI-Specific Configuration** — Use `process.env.CI` flag to apply different settings for CI runs (retries, workers, reporters, timeouts).
- **Fail on CI for test.only** — Set `forbidOnly: !!process.env.CI` to prevent accidental `test.only()` in committed code.
- **Detect CI Environment** — Detect CI environment via environment variables and apply appropriate configuration automatically.
- **Use Docker Containerization** — Use official Playwright Docker image (`mcr.microsoft.com/playwright`) for consistent test environments.
- **Preserve Artifacts in CI** — Ensure screenshots, videos, and logs are captured and stored for post-execution analysis in CI.
- **Interpret Exit Codes** — Interpret Playwright exit codes correctly: 0 for success, 1 for test failure, 2 for execution errors.