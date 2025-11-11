## Code Organization

### Module Structure
- **Rule** — Use hierarchical modules to group related functionality logically
- **Rule** — Keep `main.rs` (or `lib.rs`) focused on high-level logic and delegate to modules
- **Rule** — Use submodules to organize related functionality; avoid over-nesting (max 3-4 levels typically)
- **Rule** — For larger modules, create a directory with `mod.rs` and submodules
- **Rule** — Use `pub use` re-exports strategically to simplify the public API
- **Rule** — Restrict visibility to only what's necessary (prefer private by default)

### Packages, Crates, and Workspaces
- **Rule** — A package contains one or more crates and includes a `Cargo.toml`
- **Rule** — A crate is a tree of modules that produces a library or executable binary
- **Rule** — Use workspaces for monorepos with multiple related crates to share dependency versions and Cargo.lock
- **Rule** — In workspaces, consolidate dependencies in the root `Cargo.toml` for consistency and easier version management
- **Rule** — Separate concerns logically (core logic vs. API vs. CLI) into distinct crates within a workspace