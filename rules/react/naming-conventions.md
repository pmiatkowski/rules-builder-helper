## Naming Conventions

- **Components** — Use PascalCase (e.g., UserCard, ProductDetail) to distinguish components from regular functions and align with JSX requirements
- **Component files** — Match file names to component names in PascalCase or use kebab-case for directory names (e.g., components/user-card/UserCard.tsx)
- **Variables and functions** — Use camelCase (e.g., handleClick, userData) consistently across all non-component identifiers
- **Boolean state variables** — Prefix with is, has, or should (e.g., isActive, hasError, shouldRender) to indicate true/false values
- **Event handlers** — Prefix with handle (e.g., handleSubmit, handleInputChange, handleToggle) to clearly identify event-handling functions
- **Constants** — Use UPPER_SNAKE_CASE (e.g., MAX_RETRIES, API_TIMEOUT_MS) for constants; makes them immediately identifiable
- **Props** — Use descriptive names without abbreviations; avoid ambiguous shorthand (use user not usr; email not em)
- **Custom hooks** — Prefix with use (e.g., useAuth, useFetch, useDebounce) to signal React's hooks rules and enable ESLint validation