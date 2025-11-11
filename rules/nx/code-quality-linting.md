## Code Quality & Linting

- **Code Formatting** — Enforce consistent formatting using Prettier with workspace-level configuration to eliminate style debates
- **Linting Coverage** — Use ESLint with TypeScript parser for all `.ts` and `.tsx` files to catch logical errors and enforce architectural rules
- **Strict Linting** — Apply strict linting rules to all projects; use `// eslint-disable-next-line` sparingly with explanatory comments
- **Console Statement Prevention** — Prevent console statements in production builds via linting rules; allow only in development environment
- **Import Organization** — Configure ESLint to enforce proper import ordering and grouping
- **Module Boundary Detection** — Use `@nx/enforce-module-boundaries` to automatically detect unauthorized cross-scope dependencies during linting
- **Circular Dependency Detection** — Detect circular dependencies during linting with properly configured dependency constraints
- **Linting Exceptions** — Use `// nx-ignore-next-line` comment sparingly to bypass specific import checks with clear explanations