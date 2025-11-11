## Testing

### Test File Organization

- **Colocate tests with source files** — Place tests in the same directory as the code; follow the naming convention `filename_test.go`.
- **Use `*_test` package suffix for black-box tests** — Write external tests (testing public API only) using `package name_test`; this prevents access to unexported identifiers.
- **Write white-box tests in the same package** — Use `package name` (without `_test` suffix) to access unexported functions and variables for internal testing.
- **Organize tests by functionality** — Group related tests together; use subtests (`t.Run()`) to organize complex test scenarios.
- **Use separate `integration/` or `e2e/` directories** — Integration and end-to-end tests often live outside package directories to test multiple packages together.

### Test Naming and Structure

- **Name tests as `TestFunctionName`** — Follow the convention `func TestFunctionName(t *testing.T)` for test functions.
- **Use table-driven tests** — Define test cases as a table of inputs and expected outputs; this approach is idiomatic and reduces code duplication.
- **Keep test cases independent** — Ensure tests don't depend on execution order; each test should be runnable in isolation.
- **Use subtests for complex scenarios** — Organize complex tests using `t.Run()` to group related test cases and improve readability.
- **Avoid test pollution** — Clean up resources in `defer` statements; ensure one test's state doesn't affect another.

### Testing Best Practices

- **Test public interfaces, not implementation details** — Focus tests on public API behavior; avoid brittle tests that depend on internal implementation.
- **Use meaningful assertion messages** — Include context in failure messages (e.g., `t.Errorf("expected %v, got %v", expected, actual)`) for easier debugging.
- **Mock external dependencies** — Use interfaces to mock external services and dependencies; avoid mocking unless necessary (start with integration tests).
- **Write both positive and negative tests** — Test success cases and failure/edge cases to ensure robust error handling.
- **Run tests with `-v` flag for verbosity** — Use `go test -v ./...` during development to see detailed test output; include in CI/CD pipelines.
- **Follow the 70/20/10 principle** — Aim for 70% unit tests, 20% integration tests, and 10% end-to-end tests.

### Benchmarking

- **Use `BenchmarkFunctionName` for benchmarks** — Follow naming convention `func BenchmarkFunctionName(b *testing.B)`.
- **Report results in standard format** — Use `b.ReportAllocs()` to measure memory allocations; report timing with `b.Elapsed()` when needed.
- **Create reproducible benchmarks** — Ensure benchmarks are deterministic; avoid external state or randomness that affects results.