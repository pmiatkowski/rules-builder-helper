## Repository Structure & Organization

- **Separate apps and packages directories** — Use `apps/` for applications and services, `packages/` for libraries, tooling, and configurations to maintain clear architectural boundaries
- **No nested packages** — Turborepo does not support nested packages like `apps/a/b` due to ambiguous package manager behavior; instead use glob patterns like `packages/*` and `packages/group/*` without creating intermediate `package.json` files
- **Single purpose per package** — Each internal package should have one primary responsibility (e.g., `@repo/ui` for components, `@repo/tools-config` for tooling configuration) to improve discoverability and reduce dependency bloat
- **Avoid shared code in application packages** — Application packages should not contain shared code; extract shared code into separate packages and add them as dependencies instead
- **Organize by functional domain and runtime** — For larger monorepos, organize by functional areas (e.g., `packages/frontend`, `packages/backend`) and by programming language within those areas (e.g., `packages/backend/lib/ts`, `packages/backend/lib/go`) rather than purely technical concerns