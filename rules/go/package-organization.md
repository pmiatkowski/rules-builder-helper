## Package Organization

### Package Structure

- **Use meaningful package names** — Package names should clearly indicate their purpose and contents; avoid generic names like `util` or `helper`.
- **Group related functionality** — Keep related types, functions, and constants in the same package; split when packages become too large or responsibilities diverge.
- **Use `internal` package for private code** — Place internal-only packages in `internal/` directory; code there cannot be imported by external packages.
- **Separate public API from implementation** — Keep your public API clean and minimal; hide complexity in internal packages.
- **Avoid circular dependencies** — Ensure packages don't depend on each other directly; this maintains modularity and prevents build issues.
- **Minimize package dependencies** — Import only what you need; reduce coupling by limiting external package usage.

### Project Structure

- **Use `cmd/` for executable entry points** — Place `main.go` files in `cmd/` subdirectories for each application (e.g., `cmd/api/main.go`, `cmd/worker/main.go`).
- **Use `internal/` for non-public packages** — Keep business logic and internal utilities in `internal/` to prevent external dependencies.
- **Organize by feature or domain** — Structure packages around business domains or features rather than technical layers (e.g., `order/`, `product/` instead of `models/`, `handlers/`).
- **Use `doc.go` for package documentation** — Large packages should document themselves in a dedicated `doc.go` file.
- **Place tests alongside source code** — Store test files in the same package as the code they test (e.g., `user.go` and `user_test.go` in the same package).

### Import Organization

- **Group imports logically** — Organize imports into three groups: standard library, third-party, internal packages (separated by blank lines).
- **Sort imports alphabetically within groups** — Use `goimports` to handle this automatically; consistent ordering aids readability.
- **Use local imports carefully** — Avoid relative imports like `../package`; use full import paths based on your module name.
- **Don't use underscore imports unless necessary** — Avoid `import _ "package"` unless required for side effects (e.g., registering database drivers); document why.