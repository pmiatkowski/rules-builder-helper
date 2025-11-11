## Code Quality & Linting

- **Share ESLint configuration** — Create a dedicated `@repo/eslint-config` package that exports shared ESLint configurations for different project types (React, Node.js, backend services)
- **Configure multiple ESLint presets** — Export targeted ESLint configs from the shared config package for different environments (e.g., `./base-eslint-config`, `./react-eslint-config`, `./backend-eslint-config`)
- **Enforce consistent formatting** — Use Prettier with ESLint integration to maintain consistent code formatting across all packages; configure Prettier rules in shared ESLint config
- **Use lint-staged for pre-commit hooks** — Configure `lint-staged` and Husky to run ESLint and Prettier on staged files before commits to catch issues early
- **Avoid duplicate formatting tools** — Use either ESLint with Prettier plugin or Biome (as an alternative), but not both, to prevent conflicting rules and reduce build complexity
- **Run linting as a task** — Define `lint` tasks in each package's `package.json` and configure them in `turbo.json`; set `"outputs": []` for linting tasks since they don't produce build artifacts