## Package Naming & Imports

- **Use namespace prefixes for internal packages** — Prefix all internal packages with an organization identifier (e.g., `@acme/package-name` or `@repo/package-name`) to avoid conflicts with npm registry packages
- **Avoid barrel files (index.js re-exports)** — Do not use barrel files that re-export multiple modules from a single `index.js`; instead, define explicit export paths in `package.json` `exports` field to improve build performance, prevent circular imports, and enable tree-shaking
- **Use exports field instead of main** — Define package entrypoints using the modern `exports` field rather than the `main` field to provide IDE autocompletion, enable tree-shaking, and support Conditional Exports
- **Define specific export paths** — Create granular export paths for individual modules (e.g., `"./add"`, `"./subtract"`) rather than exporting everything from a single entry point
- **Use src/ and dist/ directory convention** — Store source code in a `src` directory and compile output to a `dist` directory within each package