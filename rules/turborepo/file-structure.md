## File Structure Best Practices

- **Use imports field for path shortcuts** — Define `imports` in `package.json` to create shorter, resilient import paths that survive refactors (e.g., `"#/*": "./*"`)
- **Avoid accessing across package boundaries** — Never use relative imports (`../`) to access files in other packages; instead, import from the other package using its namespace
- **Share configuration packages** — Create dedicated configuration packages for shared tools (TypeScript, ESLint, Prettier, Vitest) rather than duplicating configs across packages
- **Group related packages by type** — Use directory prefixes to group packages by category (e.g., `packages/configs/*`, `packages/ui/*`, `packages/utils/*`) without creating intermediate package.json files