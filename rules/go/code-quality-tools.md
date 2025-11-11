## Code Quality and Tools

### Static Analysis

- **Use `go vet` in build process** — Run `go vet ./...` to catch common mistakes; integrate into your CI/CD pipeline.
- **Use `golint` for style issues** — Run `golint ./...` (or `golangci-lint`) to identify style violations and improve consistency.
- **Enable race detection in tests** — Run tests with `go test -race ./...` to detect concurrent access issues.
- **Use linters in CI/CD** — Set up your CI pipeline to fail on linting errors; maintain consistent code quality across commits.

### Code Review Best Practices

- **Review for correctness first** — Check that code does what it intends; verify error handling and edge cases.
- **Check naming consistency** — Ensure identifiers follow Go conventions; catch inconsistent styles across the codebase.
- **Verify documentation** — All exported identifiers should have doc comments; check for outdated or missing documentation.
- **Validate interface design** — Ensure interfaces are small, focused, and appropriately scoped; flag overly complex interfaces.
- **Check for common mistakes** — Look for unchecked errors, unbounded concurrency, goroutine leaks, and race conditions.

### Continuous Improvement

- **Keep up with language updates** — Stay informed about new Go versions and features; upgrade regularly to benefit from improvements.
- **Refactor legacy code** — Gradually modernize older code to follow current best practices; prioritize high-impact areas.
- **Document architectural decisions** — Record why certain patterns were chosen; helps future maintainers understand design rationale.