## Code Quality & Formatting

- **ESLint Configuration** — Use **ESLint** with `next/core-web-vitals` config to catch common Next.js patterns and errors; add ESLint plugins for naming conventions if desired
- **Prettier Formatting** — Use **Prettier** for automatic code formatting with consistent style; set line length to 100 characters as a best practice
- **Naming Convention Plugins** — Enforce consistent naming conventions with ESLint plugins: `eslint-plugin-filenames` and `eslint-plugin-folders` for file/folder naming validation
- **Pre-commit Hooks** — Set up **Husky** pre-commit hooks with `lint-staged` to automatically lint and format code before commits; prevent style violations from entering repository
- **TypeScript Strict Mode** — Use **TypeScript strict mode** (`strict: true` in `tsconfig.json`) to enforce strict type checking
- **No HTML Links** — Enable ESLint rule `@next/next/no-html-link-for-pages` to prevent using HTML `<a>` tags for internal navigation; use `next/link` instead
- **Shared Configurations** — Define shared ESLint and Prettier configs in `.eslintrc.json` and `.prettierrc` at project root; extend in all workspace packages