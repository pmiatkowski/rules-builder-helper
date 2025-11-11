## Code Style & Best Practices

- **Consistency Over Flexibility** — Establish and document class ordering rules, naming conventions, and usage patterns within your team. Enforce these consistently through Prettier configuration and code review processes.

- **Use Design System Constraints** — Leverage Tailwind's design-by-constraints philosophy to prevent arbitrary styling decisions. Force all style choices through the configured theme to maintain visual consistency.

- **Comment Complex Patterns** — Add comments explaining non-obvious class combinations or business logic-driven styling. Example: `<!-- Classes required for print layout -->`.

- **Avoid Inline Styles** — Never use inline `style` attributes for styling that could be achieved with Tailwind classes. Inline styles bypass design tokens and create maintenance challenges.

- **Regular Code Review** — Review Tailwind class usage in PRs, checking for duplicated patterns, missing components, arbitrary value overuse, and compliance with established conventions.