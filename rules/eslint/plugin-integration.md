## Plugin Integration

- **Structure Plugin Config** — Define plugins using `plugins: { namespace: plugin }` object syntax, then reference rules as `"namespace/rule-name"`.

- **Import Plugin Correctly** — Install and import plugins as default exports, e.g., `import react from "eslint-plugin-react"` for ESM compatibility.

- **Use Plugin Configs** — Many plugins provide shared configurations; extend them with `...plugin.configs.recommended` syntax in config array.

- **Namespace Rule Names** — When using plugin rules, always prefix with the plugin namespace (e.g., `"react/prop-types"`, `"typescript-eslint/no-explicit-any"`).

- **Handle Plugin Compatibility** — Ensure plugins support flat config format; use `@eslint/compat` and `FlatCompat` for legacy-only plugins if necessary.

- **Removed JSDoc Rules** — The `require-jsdoc` and `valid-jsdoc` rules are removed; use `eslint-plugin-jsdoc` for JSDoc validation instead.

- **Migrated Style Rules** — All formatting/style rules moved to `@stylistic/eslint-plugin`; use this package for code style enforcement.

- **Deprecated Formatters** — Removed formatters like `checkstyle`, `compact`, `junit` are now separate npm packages; install them if needed.