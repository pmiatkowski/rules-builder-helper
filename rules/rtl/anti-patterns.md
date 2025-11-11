## Anti-Patterns to Avoid

- **Do not test internal state directly** — Avoid accessing component state via refs or directly querying component internals; test rendered output instead
- **Do not overuse snapshots** — Replace full-component snapshots with specific assertions on user-facing content; snapshots should not be blindly updated
- **Do not mock when integration testing** — When testing component interactions, use real implementations of child components and providers when possible
- **Do not test framework mechanics** — Avoid testing that hooks are called or internal functions execute; test the observable behavior they produce
- **Do not couple tests to CSS classes or structure** — Query elements by role, label, or text; do not query by CSS class selectors that change during refactoring
- **Do not use container.querySelector()** — Avoid querying the container directly; use `screen` utilities that encourage accessible query methods