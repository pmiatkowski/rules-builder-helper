## Dependency Management

- **Avoid circular dependencies** — Structure imports to prevent packages from importing from parent packages; use `../` imports only as a last resort, indicating a need to reconsider package boundaries
- **Manage peer dependencies carefully** — Document peer dependencies in package `package.json` and ensure consistency across dependent packages; note that peer dependencies are not included in Turborepo's dependency graph
- **Lock file requirements** — Maintain a package manager lockfile (yarn.lock, package-lock.json, or pnpm-lock.yaml) at the repository root; Turborepo uses the lockfile to understand internal package dependencies
- **Workspace configuration** — Configure workspace paths in root `package.json` (e.g., `"workspaces": ["apps/*", "packages/*"]`) to enable package manager discovery