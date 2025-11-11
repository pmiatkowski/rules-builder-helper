## Testing Standards

- **Unit Testing** — Write unit tests using Vitest for all libraries and application logic for faster execution and better developer experience
- **E2E Testing** — Write E2E tests using Playwright for critical user workflows as the recommended default for new Nx projects
- **Test File Naming** — Use `*.spec.ts` for unit tests and `*.e2e.ts` for E2E tests to clearly distinguish test types
- **CI Test Configuration** — Configure test runner to disable watch mode by default in CI using `watch: false` to prevent hanging pipelines
- **Affected Testing** — Run tests with `nx affected:test` to execute only tests for projects affected by changes, reducing CI time
- **Test Exclusion** — Exclude test files from production builds via `tsconfig` using separate configuration files
- **Test Organization** — Co-locate test files with implementation using `.spec.ts` suffix for easy identification
- **Accessibility Testing** — Integrate automated accessibility testing using tools like Axe into E2E test suite
- **Flaky Test Handling** — Implement flaky test detection and automatic retries for integration tests prone to timing issues