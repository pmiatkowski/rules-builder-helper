## Test Structure (AAA Pattern)

- **Arrange-Act-Assert (AAA) Pattern** — Structure every test with three explicit phases: Arrange (setup), Act (execution), Assert (verification) to maintain clarity and predictability
- **Single Responsibility** — Each test should verify one specific behavior or outcome; avoid testing multiple unrelated behaviors in a single test case
- **Clear Test Intent** — Write test names that describe the expected behavior, not implementation details (e.g., "should return user when ID exists" vs. "should call database query")
- **Dedicated Describe Blocks** — Use top-level `describe` block matching the component/function name; nest additional `describe` blocks only to logically group related test cases
- **Flat Nesting** — Avoid deeply nested `describe` blocks (maximum 2-3 levels); flatten structure for readability and easier test failure diagnosis
- **No Test Pollution** — Ensure complete isolation—tests should not affect each other through shared state, file modifications, or global variables