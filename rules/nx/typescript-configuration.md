## TypeScript Configuration

- **Strict Mode** — Enable strict mode globally by setting `"strict": true` in `tsconfig.base.json` for comprehensive type safety
- **Configuration Inheritance** — Individual project tsconfigs should extend `tsconfig.base.json` and only override rules when necessary
- **Additional Strict Flags** — Enable `noImplicitReturns: true`, `noFallthroughCasesInSwitch: true`, `forceConsistentCasingInFileNames: true`
- **Null Handling** — Use `undefined` (not `null`) to represent absence of values for consistency with strict null checking
- **Type Safety** — Avoid using `any` type; use `unknown` and narrow types explicitly to maintain type safety
- **Test Configuration** — Use separate `tsconfig.spec.json` with include restrictions to exclude test files from production builds
- **Barrel File Exports** — Create `index.ts` at component/module level to export public interfaces as internal barrel files for organization
- **Type Organization** — Store shared types in `types.ts` or dedicated `types/` folder and export through the public library index