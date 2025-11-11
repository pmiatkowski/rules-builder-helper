# Arrange-Act-Assert (AAA) Pattern

## Organize Test Logic into Three Phases
- **Arrange** — Set up test data, mock dependencies, and configure the component or service being tested
- **Act** — Execute the function or behavior being tested, triggering the code path that should be validated
- **Assert** — Verify the results using expect() statements and matchers to confirm behavior matches expectations

## Practical Organization
- **Place Arrange and Act in beforeEach** — Use beforeEach() blocks to handle setup and initialization operations
- **Dedicate it() blocks to Assert** — Keep it() block bodies primarily to assertion operations, keeping them concise and focused
- **Additional Act operations in it() blocks** — If additional Act operations are needed, perform them before assertions in the it() block