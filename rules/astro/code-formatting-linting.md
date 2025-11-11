## Code Formatting & Linting

- **Install Prettier with Astro plugin** — Configure Prettier with `prettier-plugin-astro` for consistent code formatting across all files
- **Create Prettier configuration** — Add a `.prettierrc.mjs` (or `.prettierrc.json`) configuration file at the project root to define Prettier settings
- **Configure Prettier ignore** — Create a `.prettierignore` file to exclude directories and file types from formatting (e.g., `dist/`, `node_modules/`, generated files)
- **Install ESLint with Astro plugin** — Configure ESLint with `eslint-plugin-astro` for code quality checks and error detection
- **Create ESLint configuration** — Add an `eslint.config.mjs` configuration file (or `.eslintrc.*`) to define ESLint rules and settings
- **Use TypeScript ESLint plugin** — Apply TypeScript ESLint plugin (`@typescript-eslint/parser`, `@typescript-eslint/eslint-plugin`) for TypeScript-specific linting
- **Add linting scripts** — Include linting and formatting scripts in `package.json` for easy execution (e.g., `"lint": "eslint ."`, `"format": "prettier --write ."`)
- **Run tools before commits** — Execute Prettier and ESLint before committing code to maintain consistent style across the project
- **Configure editor formatting** — Set up your editor (VSCode, etc.) to auto-format on save using the Prettier extension and ESLint extension
- **Enable ESLint for Astro files** — Use `eslint.validate` in VSCode settings to enable ESLint for `.astro` files