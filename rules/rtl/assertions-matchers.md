## Assertions & Matchers

- **Use jest-dom matchers for clarity** — Apply matchers like `.toBeInTheDocument()`, `.toBeVisible()`, `.toBeDisabled()` instead of generic `.toBeTruthy()` or `.toBeDefined()`
- **Import jest-dom in test setup** — Add `import '@testing-library/jest-dom'` to your `setupTests.js` to make custom matchers available globally
- **Test element visibility not just existence** — Use `.toBeVisible()` to verify elements are actually displayed; `.toBeInTheDocument()` only checks DOM presence
- **Use exact matchers for precision** — Prefer `.toHaveTextContent('exact text')` over loose matches to catch unintended text changes
- **Assert user-facing outcomes only** — Verify what users see and interact with (rendered output, visible state); avoid asserting on internal state or implementation details
- **Use regex for flexible text matching** — Apply regex with `/pattern/i` for case-insensitive matching when exact text assertions are too brittle