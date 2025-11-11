## Circular Dependency Prevention

- **Complete Avoidance** — Avoid circular dependencies entirely; they reduce code reusability and make affected algorithms less effective
- **Linting Detection** — Detect circular dependencies during linting with `@nx/enforce-module-boundaries` ESLint rule configured with dependency constraints
- **Dependency Resolution** — If circular dependencies exist between libraries: consider moving shared code to a third library, or split one library into two
- **Test File Exclusion** — Exclude test files from circular dependency analysis to allow test-only dependencies without creating hard circular links
- **Import Exception Handling** — Use `// nx-ignore-next-line` comment sparingly to bypass specific import checks with clear explanation of why the import is necessary
- **Architectural Planning** — Plan architecture to prevent circular dependencies from the outset by establishing clear dependency direction
- **Refactoring Strategies** — Apply refactoring strategies to resolve existing circular dependencies by extracting shared code or reorganizing module boundaries