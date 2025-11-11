# Testing Best Practices

## Single Responsibility
- **Test one behavior per spec** — Each test should verify one specific behavior; avoid testing multiple behaviors in a single spec
- **Multiple assertions acceptable** — Multiple assertions are acceptable if they verify a single logical behavior

## Test Independence
- **No execution order dependency** — Tests must not depend on execution order; each test should be runnable independently
- **Fresh mocks and fixtures** — Use fresh mocks and fixtures for each test to prevent state pollution

## Clear Intention
- **Make purpose obvious** — Make test purpose and expected behavior immediately obvious from the test code
- **Use descriptive names** — Use descriptive names and organize code clearly; future developers should understand intent without extensive comments

## Maintainability
- **Refactor with code changes** — Refactor tests as code evolves; keep tests in sync with production code changes
- **Update with requirements** — Update tests when requirements change; outdated tests are worse than no tests
- **Use consistent patterns** — Use consistent patterns across the test suite for predictability and ease of navigation

## Avoid Anti-Patterns
- **Test behavior, not implementation** — Don't test implementation details; test observable behavior and public contracts
- **No interdependent tests** — Don't create interdependent tests; each should stand alone
- **Control time in tests** — Don't use setTimeout() in tests without controlling time (use fakeAsync())
- **Mock external dependencies only** — Don't mock excessively; mock only external dependencies, not internal implementations