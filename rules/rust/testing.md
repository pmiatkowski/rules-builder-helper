## Testing

### Test Organization and Structure
- **Rule** — Place unit tests in the same file as production code within a `#[cfg(test)]` module named `tests`
- **Rule** — Use `#[test]` attribute to mark individual test functions
- **Rule** — Annotate test modules with `#[cfg(test)]` to exclude them from non-test builds
- **Rule** — Import production code with `use super::*;` in test modules
- **Rule** — Integration tests go in a `tests/` directory at crate root; treat them as separate crates
- **Rule** — Doc tests in documentation comments verify usage examples; use triple backticks with `rust` language tag
- **Rule** — Run all test types: `cargo test` executes unit tests, integration tests, and doc tests

### Test Best Practices
- **Rule** — Follow Arrange-Act-Assert (AAA) pattern: set up state, execute code, verify results
- **Rule** — Test one concept per test function for clarity and focused failure reporting
- **Rule** — Use descriptive test names that explain what's being tested (e.g., `test_parse_valid_input_returns_ok`)
- **Rule** — Test both success paths and error conditions (happy path and edge cases)
- **Rule** — Use `assert!`, `assert_eq!`, `assert_ne!` for assertions; prefer specific assertions over generic `assert!`
- **Rule** — Parameterize tests with multiple inputs using nested loops or helper functions
- **Rule** — Use `#[should_panic]` to verify that functions panic on invalid input when appropriate
- **Rule** — Write tests for panic conditions, error returns, and boundary cases
- **Rule** — Leverage test coverage tools to ensure comprehensive testing; aim for branch coverage over line coverage
- **Rule** — Avoid test interdependencies; each test should be independently runnable