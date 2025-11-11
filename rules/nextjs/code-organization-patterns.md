## Code Organization & Patterns

- **Feature-Based Structure** — Use **feature-based folder structure** to group related components, hooks, utilities, and tests together; improves scalability and code discoverability
- **Dependency Injection** — Implement **Dependency Injection (DI)** patterns for loose coupling between business logic and repositories; use interfaces to define boundaries between layers
- **Factory Patterns** — Use **Factory patterns** for creating complex objects; centralize object creation logic to simplify testing and maintenance
- **Repository Pattern** — Implement **Repository pattern** to abstract data access logic; separate data sources from business logic for easier mocking in tests
- **Custom Hooks** — Use custom hooks to encapsulate stateful logic; extract complex component logic into reusable hooks with `use` prefix
- **Utility Functions** — Create utility functions for common operations; place in `lib/utils` or feature-specific `utils` folders
- **Constants Management** — Use **constants** file to define application-wide or feature-wide constants; avoid magic strings and numbers in code
- **Error Boundary Wrappers** — Implement **Error boundary wrapper components** using `React.Component` with `getDerivedStateFromError()` and `componentDidCatch()` for class-based error boundaries
- **Context API Usage** — Use **Context API** judiciously for global state (themes, auth); avoid over-using Context for frequently changing state