## Testing & Coverage

- **Organize tests per package** — Configure test scripts in each package's `package.json` rather than running a monorepo-wide test suite to enable caching and parallel execution
- **Use separate test configurations** — Define separate `test` and `test:watch` tasks in `turbo.json` to distinguish between CI runs (cacheable) and local development (persistent, non-cacheable)
- **Collect coverage in JSON format** — Configure test runners to output coverage reports as JSON (e.g., `coverage-summary.json`) in each package's coverage directory for aggregation
- **Merge coverage reports** — Use tools like `nyc merge` to aggregate individual package coverage reports into a single monorepo-wide coverage report