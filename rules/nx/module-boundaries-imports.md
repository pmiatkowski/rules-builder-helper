## Module Boundaries & Imports

- **Boundary Enforcement** — Configure `@nx/enforce-module-boundaries` ESLint rule with explicit dependency constraints based on project tags
- **Dependency Rules** — Establish clear rules: feature libraries can depend on any type; UI libraries depend only on utilities; data-access depends on data-access and utilities; shared libraries depend only on shared
- **Buildable Dependencies** — Set `enforceBuildableLibDependency: true` to prevent non-buildable libraries from importing buildable libraries
- **Transitive Dependencies** — Set `banTransitiveDependencies: true` to enforce explicit dependency declarations and prevent hidden transitive dependencies
- **Circular Dependency Prevention** — Prevent libraries from importing their own barrel files to avoid circular dependencies
- **Internal Library Imports** — Use relative imports (e.g., `./components/my-component`) within a library to avoid self-referential barrel file imports
- **External Library Imports** — Use path-mapped imports via `tsconfig.json` paths (e.g., `@myorg/ui-buttons`) for imports between libraries
- **Path Mapping Configuration** — Define path mappings in `tsconfig.base.json` for all libraries to enable IDE auto-completion and refactoring support
- **Public API Exports** — Export public APIs through `index.ts` barrel files that re-export only what consumers need
- **Performance Imports** — Prefer specific imports over barrel files in performance-critical paths to reduce bundle size
- **Import Ordering** — Configure ESLint to enforce import ordering: external dependencies first, then absolute imports, then relative imports