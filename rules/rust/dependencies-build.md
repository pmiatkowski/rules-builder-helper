## Dependencies and Build Management

### Cargo.toml and Dependency Management
- **Rule** — List only dependencies actually used in the project; remove unused crates to speed compile times
- **Rule** — Use semantic versioning for dependency specifications (e.g., `serde = "1.0"`)
- **Rule** — Commit `Cargo.lock` for binary projects; `Cargo.lock` is auto-generated for library crates
- **Rule** — Use workspace dependencies in monorepos to ensure consistent versions across crates
- **Rule** — Consolidate shared dependencies in the root `Cargo.toml` for workspace projects
- **Rule** — Include common metadata in `Cargo.toml`: authors, description, license, homepage, documentation, repository, keywords, categories
- **Rule** — Use feature flags to conditionally compile code and dependencies for different use cases
- **Rule** — Keep dependency versions aligned to avoid conflicts and reduce compile times
- **Rule** — Regularly audit and update dependencies; use `cargo-deny` to check for known vulnerabilities
- **Rule** — Use `cargo tree` to inspect dependency hierarchy and identify unused transitive dependencies

### Binary Size and Compile Time
- **Rule** — Remove unused dependencies identified by compiler warnings
- **Rule** — Use dev-dependencies and build-dependencies appropriately; they shouldn't be in runtime binaries
- **Rule** — Enable incremental compilation for faster iteration during development
- **Rule** — Consider splitting large monoliths into smaller, focused crates
- **Rule** — Strip debug symbols and optimize for size in release builds if needed: `[profile.release] strip = true`
- **Rule** — Use conditional compilation (`#[cfg(...)]`) to reduce code that's always compiled