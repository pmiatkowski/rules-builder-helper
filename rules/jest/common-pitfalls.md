## Common Pitfalls to Avoid

- **Missing Test Wrapping** — Never pass unwrapped function directly to `.toThrow()` (e.g., wrong: `expect(func()).toThrow()`)—always wrap in arrow function or use `toThrowError()`
- **Async Without Return/Await** — Returning promise from test or using `async/await` is mandatory for async tests—omitting either causes false positives
- **Skipped Tests Committed** — Never commit code with `.skip` or `.only` modifiers left active; use for temporary debugging only and remove before commit
- **Over-Mocking** — Over-mocking (especially internals) creates brittle tests that break on refactoring even if behavior is correct—test observable outputs, not internals
- **Mixed Snapshot & Assertions** — Do not mix snapshot testing with other assertions in same test; keep snapshot tests focused on single responsibility
- **Snapshot Pollution** — Do not snapshot dynamic data (timestamps, UUIDs, random values) without normalization—causes snapshot failures on every run
- **Assertion Overload** — Do not verify unrelated outcomes in single test; keep assertions focused on single behavior to identify root cause of failures quickly
- **Test Implementation Details** — Avoid testing private methods or internal state directly; test through public API to ensure refactoring safety
- **Relying on Test Order** — Never design tests that depend on execution order; verify independence by running tests in random order periodically
- **Forgot to Restore Mocks** — Forgetting to clear/reset mocks between tests causes state pollution; use `clearMocks: true` in config as safety net
- **Missing beforeEach Cleanup** — Forgetting cleanup in `afterEach` leaves test artifacts (timers, file handles, DOM nodes) affecting subsequent tests
- **Generic Test Names** — Avoid ambiguous names like "works correctly" or "test passes"; use specific names that explain what behavior is verified