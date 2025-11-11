## Async Programming and Assertions

### Asynchronous Programming

- **Always Use Async/Await** — Declare test functions as `async` and properly `await` all browser actions to ensure operations complete before proceeding.
- **Await Every Action** — Await page navigation (`page.goto()`), clicks, form fills, and wait methods to prevent race conditions and ensure correct execution order.
- **No Manual Sleeps** — Avoid hardcoded delays like `await page.waitForTimeout(1000)`; use Playwright's built-in auto-waiting mechanisms and explicit waits instead.
- **Avoid Promise Chains** — Don't use `.then()` chains; maintain consistency with async/await syntax throughout test code for readability.
- **Handle Error Propagation** — Ensure errors from async operations are properly caught and handled; unhandled promise rejections can cause silent failures.

### Assertions and Expectations

- **Use expect() for Assertions** — All validations should use Playwright's `expect()` function with appropriate matchers.
- **Await Async Matchers** — Use async matchers (e.g., `await expect(locator).toBeVisible()`) which automatically retry and wait until conditions are met.
- **Use Synchronous Matchers Sparingly** — Use synchronous matchers (e.g., `expect(value).toBeTruthy()`) only for non-async values; always verify when a matcher requires `await`.
- **Multiple Assertions Per Test** — Include multiple assertions within a single test when they validate different aspects of the same workflow; avoid one assertion per test.
- **Add Descriptive Messages** — Add custom error messages to assertions for clarity: `await expect(element).toBeVisible({ timeout: 5000 })`.
- **Test One Outcome Per Line** — Each assertion should test one specific condition; avoid bundling multiple validations into complex conditional logic.