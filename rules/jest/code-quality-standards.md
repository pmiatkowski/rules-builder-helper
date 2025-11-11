## Code Quality Standards

- **DRY Principle** — Extract repetitive test setup into helper functions or factory methods to reduce duplication and improve maintainability
- **Readability Over Cleverness** — Write tests for clarity, not for code golf or cleverness; future maintainers should understand test intent instantly
- **Test Documentation** — Use comments to explain complex test logic, mock behaviors, or non-obvious assertions; tests are documentation for expected behavior
- **Consistent Style** — Follow project's code style guide in test files; tests are production code and deserve equal care
- **Test Helpers** — Create reusable helper functions for common operations (rendering components, creating mock data, asserting states) to reduce test duplication
- **Descriptive Variables** — Use clear variable names in tests (e.g., `validUserData`, `errorMessage`) instead of cryptic abbreviations
- **One Assertion Per Test** — Prefer one assertion per test when possible; multiple assertions should test related aspects of single behavior
- **Logical Grouping** — Use nested `describe` blocks to group test cases by scenario (e.g., "when user exists," "when user not found") for clear organization