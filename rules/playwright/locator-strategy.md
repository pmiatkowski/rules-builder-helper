## Locator Strategy and Element Selection

- **Prefer Built-in Locators** — Use Playwright's recommended locators: `getByRole()`, `getByText()`, `getByLabel()`, `getByPlaceholder()`, `getByAltText()`, `getByTitle()`.
- **Role-Based Locators First** — Use `page.getByRole()` as the primary strategy since it mimics how users perceive the page and improves accessibility.
- **Use Test IDs as Fallback** — Use `page.getByTestId()` when user-facing attributes aren't available; add `data-testid` attributes to the application specifically for testing.
- **Avoid CSS and XPath** — Never use CSS selectors or XPath expressions as primary strategies—they break easily when DOM changes and create brittle tests.
- **Avoid Complex Selector Chains** — Avoid long, deeply nested selectors like `#tsf > div:nth-child(2) > div.A8SBwf...`; such selectors are hard to maintain and fragile.
- **Choose Stable Selectors** — Choose locators based on semantic meaning and accessibility attributes that remain stable across UI/styling changes.
- **Use Locator Chaining for Precision** — Chain locators when necessary to narrow scope (e.g., `page.locator('form').locator('button[type="submit"]')`) but avoid over-chaining.
- **Keep Selectors Updated** — Regularly review and update selectors when the application changes to prevent test breakage proactively.