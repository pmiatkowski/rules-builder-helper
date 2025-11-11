## TypeScript Integration

- **Install TypeScript ESLint** — Use `typescript-eslint` package for TypeScript support; configure parser as `typescript().parser`.

- **Separate File Groups** — Create distinct config objects for `.ts`/`.tsx` files with TypeScript parser vs JavaScript files with default parser.

- **Extend TypeScript Configs** — Include `...tseslint.configs.recommended` or `...tseslint.configs.strict` for TypeScript-specific best practices.

- **Configure ParserOptions** — For TypeScript, specify `project` option pointing to `tsconfig.json` for accurate type-aware linting rules.