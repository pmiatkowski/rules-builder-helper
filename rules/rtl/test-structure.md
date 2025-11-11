## Test Structure & Organization

- **Follow AAA pattern rigorously** — Structure every test as Arrange (setup) → Act (user interaction) → Assert (verification) using clear comment separators
- **Use descriptive test names** — Write test names that describe user behavior (`should display error message when submitting invalid form`) not implementation (`should call handleSubmit`)
- **Group tests with describe blocks** — Use `describe()` to organize related tests hierarchically, mirroring your component's features or user flows
- **One assertion focus per test** — Prefer tests that verify one user behavior per test case; multiple assertions are acceptable if they verify the same behavior outcome
- **Keep tests independent** — Ensure each test can run in isolation; do not rely on other tests' state or execution order
- **Avoid test nesting anti-patterns** — Don't nest `beforeEach` or `afterEach` hooks deeply; keep test setup flat and readable