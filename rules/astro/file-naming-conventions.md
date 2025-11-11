## File Naming & Path Conventions

- **Use PascalCase for Astro components** — Name Astro component files using PascalCase (e.g., `Header.astro`, `Button.astro`, `CardLayout.astro`)
- **Use kebab-case for pages** — Name page files and dynamic route parameters using kebab-case (e.g., `about.astro`, `[slug].astro`, `[...404].astro`)
- **Use camelCase for utilities** — Name utility functions and non-component JavaScript files using camelCase (e.g., `formatDate.ts`, `fetchUserData.ts`)
- **Use UPPER_SNAKE_CASE for constants** — Name constant values and configuration variables using UPPER_SNAKE_CASE
- **Define path aliases** — Configure path aliases in `tsconfig.json` using the `@` prefix (e.g., `@components/`, `@layouts/`, `@utils/`) to replace relative import paths
- **Avoid deep relative imports** — Use path aliases instead of deeply nested relative import paths (e.g., import from `@components/Button` instead of `../../components/Button`)