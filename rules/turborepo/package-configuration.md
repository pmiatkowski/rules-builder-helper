## Package Configuration

- **Every package requires package.json** — Each package (including grouping folders) must have its own `package.json` to be discoverable by package managers and Turborepo
- **Declare all dependencies locally** — Install dependencies directly in the package that uses them, not in the root `package.json`, unless they are repository management tools (turbo, husky, lint-staged)
- **Few dependencies at root** — Only repository management tools (turbo, changesets, husky, lint-staged) should be installed in the root `package.json`; all application and library dependencies belong in individual packages
- **Explicit version management** — Use consistent versioning strategies across packages; avoid mixing multiple versions of the same dependency unless justified by different team priorities or timelines
- **TypeScript config inheritance** — Use a shared base `tsconfig.json` from a dedicated package (e.g., `@repo/typescript-config`) and extend from it in each package rather than using a root-level config