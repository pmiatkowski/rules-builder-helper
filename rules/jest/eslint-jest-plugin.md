## ESLint Jest Plugin Rules

- **enforce-expect-expect** — Require at least one `expect()` call per test to catch empty or incomplete test cases
- **no-disabled-tests** — Prevent `.skip` or `.only` from being committed; catch accidentally skipped tests before merge
- **no-conditional-expect** — Disallow `expect()` inside conditional blocks; assertions should always execute (not conditionally)
- **no-commented-out-tests** — Remove commented-out test code; use `.skip` if temporarily disabling, then remove before commit
- **require-hook** — Enforce setup/teardown code placement; setup should be in `beforeEach`/`beforeAll`, not in test bodies or `describe` blocks
- **require-to-throw-message** — Require error message in `.toThrow()` to clarify expected error and improve test readability
- **no-standalone-expect** — Disallow `expect()` outside of test/it blocks; assertions must be in proper test context
- **no-test-prefixes** — Use `test()` or `it()` consistently; avoid mixing `test()`, `it()`, `fit()`, `xit()` styles in same file
- **prefer-todo** — Use `test.todo('description')` for not-yet-implemented tests instead of empty test bodies