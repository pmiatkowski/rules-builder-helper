## Test Organization and Structure

- **Use .spec Extensions** — Use `.spec.ts` or `.spec.js` extensions for test files to clearly identify them as test specifications.
- **Feature-Based Folder Hierarchy** — Organize tests by feature/module/context (e.g., `/tests/login/`, `/tests/checkout/`) rather than dumping all tests in one directory.
- **Descriptive Test Names** — Use clear, descriptive test names that describe what is being tested and expected outcome (e.g., `'should display error message for invalid email'`).
- **Group Related Tests with describe()** — Group related tests using `test.describe()` blocks to improve readability and allow for shared setup/teardown logic.
- **Single Workflow Focus** — Each test should focus on a single user workflow or specific behavior; avoid testing multiple unrelated features in one test.
- **Test Independence** — Each test must run independently without relying on results or state from other tests, ensuring reliable isolated execution.