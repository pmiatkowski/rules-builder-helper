## Test Naming Conventions

- **Descriptive Test Names** — Use clear, descriptive names for `test()` or `it()` blocks (e.g., "creates user with valid data" rather than "test user creation")
- **Behavior-Focused Naming** — Prefix test names with action verbs like "should," "does," "returns," "throws," to communicate expected behavior explicitly
- **Avoid Ambiguous Names** — Never use generic names like "test 1," "works," or "correct"; these provide no insight into what is being tested or why it failed
- **Test Grouping with Describe** — Use `describe` blocks to group related tests by feature or function; organize logically (e.g., "valid input," "invalid input," "edge cases")
- **Consistent Terminology** — Use consistent naming patterns for similar test scenarios across all test files to aid searchability and understanding