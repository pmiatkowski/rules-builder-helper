## Code Quality and Style

### Code Formatting

- **Use Prettier for consistent code formatting** — Automated code formatting
- **Configure Prettier in project and commit config to version control** — Team consistency
- **Run Prettier on pre-commit hook** — Enforce formatting automatically
- **Don't mix formatting styles in same project** — Consistency across codebase

### Linting

- **Use ESLint with TypeScript plugin (@typescript-eslint)** — TypeScript-aware linting
- **Enable recommended rule sets as baseline** — Start with proven rules
- **Configure project-specific rules as needed** — Customize for your needs
- **Run linter in CI/CD pipeline** — Automated quality checks
- **Fix lint errors before committing code** — Maintain code quality

### Code Organization

- **Organize code by feature/domain rather than technical layer** — Domain-driven design
- **Keep related code close together** — Locality of behavior
- **Extract reusable utilities to shared modules** — DRY principle
- **Maintain clear separation of concerns** — Single responsibility
- **Limit file length to manageable size** — Under 300-400 lines

### Magic Numbers and Strings

- **Avoid magic numbers and strings in code** — Use named constants
- **Define named constants for configuration values** — Self-documenting configuration
- **Use enums or const objects for related constants** — Group related values
- **Document meaning of numeric constants** — Explain non-obvious values
