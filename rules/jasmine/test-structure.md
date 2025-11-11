# Test Structure & Organization

## Suite Definition
- **Use describe() for test suites** — Create test suites that group related test cases for specific components, services, or modules
- **Name suites descriptively** — Immediately convey what is being tested (e.g., `describe('UserService', () => {})`)
- **Nest describe() blocks** — Create hierarchical test organization by functionality or feature area
- **Progressive specificity** — Each nested level should represent a progressively more specific aspect of the code being tested

## Spec (Test Case) Definition
- **Use it() for individual tests** — Define individual test cases/specifications with clear behavior descriptions
- **Write descriptive it() names** — Clearly state what behavior is being tested and the expected outcome
- **Use assertive language** — Avoid vague names like "should work"; instead use phrases like "should return user data when API succeeds"
- **Keep names concise but informative** — The full hierarchy should read as a complete sentence describing the test

## Test Isolation & Independence
- **Execute tests independently** — Each test must run without depending on the state or execution order of other tests
- **Never share mutable state** — Avoid sharing state between test cases that could cause side effects or inconsistent results
- **Use beforeEach() for clean fixtures** — Set up clean fixtures and mocks before each test to ensure fresh state
- **Avoid beforeAll()/afterAll() when possible** — These retain state across tests; use only when setup is expensive and tests don't depend on shared state