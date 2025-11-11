## Common Pitfalls & Anti-Patterns

- **Avoid @apply Directives for Complex Styles** — Don't use `@apply` to extract complex style patterns or to recreate CSS architecture. Use it only for simple, frequently-repeated utility combinations; otherwise, build components instead.

- **Don't Override with !important** — Avoid using `!important` with Tailwind classes; this indicates CSS specificity issues. Instead, review your component's class ordering and CSS cascade to resolve conflicts naturally.

- **Prevent Utility Class Bloat** — Limit the number of classes on a single element. If an element has more than 10-12 classes, it's likely a candidate for component extraction or @apply extraction into a semantic class.

- **Avoid Overusing Arbitrary Values** — Use arbitrary values only for truly unique, one-off cases. Recurring arbitrary values suggest missing design tokens that should be added to your theme config.

- **Don't Ignore Naming Conventions** — Without consistent naming conventions, teams create fragmented class usage. Use Prettier plugin enforcement and document your team's class ordering and naming standards.