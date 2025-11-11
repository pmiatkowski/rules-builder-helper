## Fixtures and Reusable Components

- **Leverage Built-in Fixtures** — Use Playwright fixtures (`@playwright/test`) to encapsulate setup and teardown logic, promoting code reuse and consistency.
- **Create Custom Fixtures** — Create custom fixtures by extending the base test fixture to provide domain-specific context (e.g., `authenticatedPage`, `adminContext`).
- **Use Fixture Composition** — Allow fixtures to depend on other fixtures to build complex scenarios from simpler building blocks.
- **Keep Fixtures Focused** — Keep fixtures slim and focused; avoid bundling unrelated setup into a single fixture.
- **Manage Fixture Scope Appropriately** — Use appropriate fixture scopes (`test`, `module`, `worker`, `session`) based on whether setup should be repeated or shared.