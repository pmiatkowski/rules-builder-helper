## Query Selection & Priorities

- **Prioritize queries by user accessibility** — Use `getByRole`, `getByLabelText`, `getByPlaceholderText`, and `getByText` first as they represent how users interact with elements
- **Use semantic queries as second priority** — Apply `getByAltText` and `getByTitle` for non-interactive content like images and dividers
- **Use data-testid as last resort** — Only use `getByTestId` when semantic queries are impossible; test IDs are invisible to users and screen readers
- **Query priority order** — Accessibility queries → Semantic queries → Test IDs; this forces better accessibility by default
- **Avoid querying implementation details** — Do not query custom components directly; query rendered DOM elements that users interact with instead