## Modules and Imports

### Module Syntax
- **Prefer ES6 import/export** — Use ES6 import/export syntax over require/exports for better static analysis and tree-shaking

### Import Organization
- **Use explicit named imports** — Use explicit, named imports for clarity; avoid import * as unless justified
- **Group and order imports** — Group imports by type (standard libraries, third-party, local) and order them consistently

### Import Paths
- **Avoid root-traversing paths** — Do not use relative paths that traverse above the project root; use path aliases or absolute imports