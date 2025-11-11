## Auto-Waiting and Actionability

- **Rely on Auto-Waiting** — Playwright automatically waits for actionability checks (element is visible, enabled, stable) before performing actions—don't add manual waits for this.
- **Understand Actionability Checks** — Elements must pass actionability checks before actions execute: visible, enabled, not covered by other elements, stable position.
- **Use Explicit Waits When Needed** — Use `page.waitForSelector()`, `page.waitForFunction()`, or `page.waitForNavigation()` only for custom conditions not covered by auto-waiting.
- **Distinguish Implicit vs. Explicit** — Distinguish between built-in auto-waiting (implicit) and developer-added waits (explicit) to avoid redundant waits.