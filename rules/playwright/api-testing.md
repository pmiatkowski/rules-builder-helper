## API Testing Integration

- **Use Route Interception** — Use `page.route()` to intercept and modify API responses dynamically for scenario testing without external dependencies.
- **Mock External Services** — Mock third-party API calls to eliminate external service dependencies and reduce test flakiness.
- **Inspect Request/Response Activity** — Use `page.on('request', ...)` and `page.on('response', ...)` to capture and validate network activity.
- **Consider API Testing Before UI** — For complex scenarios, consider API testing alongside UI testing for comprehensive coverage and faster feedback.