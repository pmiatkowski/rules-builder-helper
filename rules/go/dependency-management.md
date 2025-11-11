## Dependency Management

- **Use modules for dependency management** — Go modules are the standard; maintain `go.mod` and `go.sum` files for reproducible builds.
- **Keep dependencies minimal** — Only import packages you actually use; avoid unnecessary transitive dependencies.
- **Pin minor/patch versions** — Use specific versions in `go.mod` to avoid unexpected breaking changes (e.g., `v1.2.3` instead of `^1.2.0`).
- **Review dependency licenses** — Ensure dependencies have compatible licenses; document license compliance.
- **Use vendoring for stability** — Run `go mod vendor` when needed for offline builds or additional control over dependencies.