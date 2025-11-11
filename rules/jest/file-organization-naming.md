## File Organization & Naming

- **Test File Naming** — Use `.test.js`, `.test.ts`, `.spec.js`, or `.spec.ts` suffixes (e.g., `Button.test.js`); pick one convention and apply consistently across project
- **Co-location Pattern** — Place test files adjacent to source files (recommended for small-to-medium projects) to maintain tight file relationships and ease navigation
- **Mirror Pattern** — Mirror source directory structure in separate `tests/` directory for larger codebases to maintain logical separation while keeping parallel organization clear
- **Dedicated Test Directory** — Use `__tests__/` folders within source directories for complex test setups; Jest automatically discovers test files in this convention
- **File Organization** — Ensure Jest can auto-discover tests by using standard patterns; configure custom patterns via `testMatch` if using non-standard naming
- **Import Path Management** — Place test files next to source files (co-location) to avoid excessively long import paths and reduce debugging overhead when navigating code