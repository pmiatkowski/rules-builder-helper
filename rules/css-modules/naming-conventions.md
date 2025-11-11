## Naming Conventions

- **camelCase Classes** — Use camelCase for class names within CSS Modules to align with JavaScript naming conventions and enable dot notation access (`styles.myButton` instead of `styles['my-button']`)
- **Auto-conversion** — Configure your build tool to automatically convert kebab-case selectors to camelCase using the `exportLocalsConvention: 'camelCase'` option in css-loader configuration
- **Descriptive Names** — Keep class names short, meaningful, and descriptive; avoid cryptic abbreviations that reduce readability for future developers
- **Base Class Naming** — Use single-word or short, compound names for base classes (e.g., `button`, `container`, `header`) rather than lengthy, overly-specific names
- **No Numeric Prefixes** — Avoid numeric prefixes in class names; numbers at the beginning are invalid CSS identifiers and require escaping