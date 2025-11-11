## Configuration & Setup

- **Use Flat Config Format** — Migrate from `.eslintrc` to `eslint.config.js` as the new default configuration format in ESLint v9+. Flat config provides simpler configuration, better performance, and explicit native loading.

- **Export Configuration as Array** — Use `export default [{ ... }]` to define configuration objects in an array format, enabling cascading rules without nested merging overhead.

- **Use defineConfig Helper** — Import `defineConfig` from `eslint/config` to get better type hints and validation when configuring ESLint programmatically.

- **Node.js Version Requirement** — Ensure Node.js v18.18.0 or higher is installed, as ESLint v9+ dropped support for older versions including Node.js < v18.18 and v19.

- **Import ESLint Recommended Rules** — Use `@eslint/js` package to access ESLint's recommended and all rules instead of string references like `"eslint:recommended"` which are no longer supported in flat config.

- **Specify Files Pattern** — Define which files each configuration object applies to using the `files` key with glob patterns (e.g., `["**/*.js", "**/*.jsx"]`) for targeted linting.