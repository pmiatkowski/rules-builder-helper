## Code Documentation and Comments

- **Write self-documenting code** — Use clear names, logical structure, and explicit patterns; reduces need for comments
- **Comment complex business logic only** — Avoid redundant comments restating code; explain why decisions were made, not what code does
- **Use JSDoc for public APIs** — Document component props, function parameters, return types with JSDoc comments; enables IDE tooltips
- **Include practical examples in documentation** — For complex components/hooks, provide usage examples showing common patterns
- **Document assumptions and constraints** — Explain assumptions (e.g., "assumes data sorted by date") and constraints (e.g., "max 1000 items")
- **Use inline comments for JSX logic** — For conditional rendering or complex expressions inside JSX, use {/* comment */} syntax to explain intent
- **Keep comments in sync with code** — Outdated comments are worse than no comments; update when logic changes
- **Document error handling** — Explain how errors are caught and handled; mention recovery strategies