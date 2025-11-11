# DRY Principle & Code Reusability

## Avoid Test Duplication
- **Extract common setup** — Extract common setup code into beforeEach() blocks shared across multiple specs
- **Create reusable helpers** — Create reusable helper functions for common assertions or test patterns
- **Use this context** — Use this context to share variables between beforeEach() and it() blocks (Jasmine cleans this between tests)

## Helper Functions and Utilities
- **Create assertion helpers** — Create functions for complex assertion sequences or repeated test operations
- **Keep helpers focused** — Keep helpers simple and focused on a single responsibility
- **Document purposes clearly** — Document helper function purposes clearly for maintainability