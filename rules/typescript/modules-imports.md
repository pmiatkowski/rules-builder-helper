## Modules and Imports

### Module Organization

- **One module per file as default pattern** — Clear module boundaries
- **Use ES6 module syntax (import/export) exclusively** — Modern JavaScript standard
- **Organize files by feature or domain rather than by technical type** — Domain-driven structure
- **Keep module dependencies unidirectional** — Avoid circular dependencies
- **Use barrel exports (index.ts) to simplify imports but don't overuse** — Balance convenience and complexity

### Import Statements

- **Group imports: third-party libraries, then application modules, then relative imports** — Organized import blocks
- **Use named imports over default imports for better refactoring support** — Easier to rename
- **Import only what you need** — Avoid importing entire modules
- **Use import type for type-only imports to avoid runtime overhead** — Eliminate type imports from bundles
- **Prefer absolute imports over relative imports for better maintainability** — Less fragile to refactoring
- **Use path aliases in tsconfig.json for cleaner import statements** — Readable import paths

### Export Patterns

- **Prefer named exports over default exports** — Better IDE support and refactoring
- **Export at declaration rather than at end of file** — Co-locate export with definition
- **Don't export internal implementation details** — Hide private APIs
- **Use re-exports to create public API surface** — Barrel exports for public interfaces
- **Document exported APIs with JSDoc comments** — Provide API documentation
