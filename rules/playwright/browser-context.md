## Browser Context and Test Isolation

- **Utilize Browser Contexts** — Each test receives its own isolated `BrowserContext` (incognito-like profile) with independent cookies, storage, and session data.
- **Prevent State Leakage** — Leverage context isolation to prevent test state from leaking between tests; Playwright handles this automatically via contexts.
- **Multi-Context Testing** — For multi-user testing, create multiple contexts within a single test to simulate concurrent user interactions.
- **Context Reuse Considerations** — Share a single context across multiple tests only when intentional (e.g., for performance); default to per-test isolation.
- **Manage Cookies Appropriately** — Use `context.clearCookies()` in teardown if manually managing session state; rely on fresh contexts for automatic cleanup.