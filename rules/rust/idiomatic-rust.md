## Idiomatic Rust

### Pattern Matching and Expressions
- **Rule** — Use `match` expressions extensively; they're more expressive and safer than `if-else` chains
- **Rule** — Handle `Result` and `Option` with combinators (`map()`, `and_then()`, `unwrap_or()`) rather than nested matches when simple
- **Rule** — Prefer `if let` or `while let` for matching single patterns against `Option` or `Result`
- **Rule** — Use exhaustive matches and avoid catch-all `_` patterns unless intentional; exhaustive matching catches new enum variants
- **Rule** — Destructure patterns to extract values concisely: `let (x, y) = (1, 2);`
- **Rule** — Use pattern matching in function parameters for immediate destructuring

### Trait and Behavior Design
- **Rule** — Implement `Default` trait to provide sensible defaults for types
- **Rule** — Use extension traits (implement internal traits on external types) to add methods to existing types safely
- **Rule** — Leverage blanket implementations to implement a trait for all types satisfying a bound (powerful pattern)
- **Rule** — Prefer implementing trait methods over standalone functions for types that need associated behavior
- **Rule** — Pack related functionality into modules for encapsulation and organization
- **Rule** — Minimize public API surface; make fields private and expose only necessary methods

### Code Quality and Best Practices
- **Rule** — Keep functions focused; write code that does one thing well
- **Rule** — Avoid unnecessary complexity; simplicity aids readability and maintainability
- **Rule** — Use meaningful variable and function names; invest in clarity
- **Rule** — Leverage Rust's idioms and conventions for code that feels "Rusty"
- **Rule** — Follow SOLID principles adapted for Rust (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion)
- **Rule** — Use linters like `cargo clippy` and enforce clean code: `cargo clippy -- -D warnings`
- **Rule** — Run `cargo fmt` automatically to maintain consistent formatting
- **Rule** — Refactor proactively; Rust's compiler helps catch mistakes during refactoring