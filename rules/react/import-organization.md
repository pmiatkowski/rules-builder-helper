## Import Organization and Module Structure

- **Follow consistent import order** — Group imports into sections: core libraries (React) → third-party libraries → custom components/hooks → utilities → styles/assets; separate groups with blank lines
- **Use relative imports for internal modules** — Prefer ./components/Button over absolute paths for project files; use path aliases (tsconfig paths) for deep nesting
- **Avoid circular dependencies** — Structure imports to maintain unidirectional dependency flow; use dependency diagrams to identify circular relationships
- **Import only needed exports** — Use named imports for specific items; default exports only for single primary export per file; enables tree-shaking
- **Keep imports at file top** — All imports should be at file top before any code; improves readability and helps identify dependencies quickly
- **Use descriptive import names** — Avoid ambiguous names; use import aliases for clarity (e.g., import * as UserService from './services/user')
- **Lazy import dynamic modules** — Use dynamic import() for optional features or large modules loaded conditionally; combine with React.lazy() for components