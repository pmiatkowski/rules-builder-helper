## Error Handling and Flakiness Prevention

- **Identify Root Causes** — When tests fail, investigate the underlying cause (timing, selector issues, external dependencies) rather than adding retry logic.
- **Configure Retries Strategically** — Use `retries` configuration for CI environments: `retries: process.env.CI ? 2 : 0` for flaky test tolerance.
- **Avoid Retry as a Band-Aid** — Don't use retries to mask unstable tests; fix the underlying issues (timeouts, waits, selectors) instead.
- **Monitor Flaky vs. Failed** — Monitor flaky test reports (failed then passed on retry) to identify tests needing stabilization.
- **Mock External Services** — Mock external API responses using `page.route()` to eliminate external service dependencies and reduce flakiness.
- **Handle Exceptions Properly** — Wrap uncertain operations in try-catch blocks when necessary; log errors for debugging rather than silently catching them.