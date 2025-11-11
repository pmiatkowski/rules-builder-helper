## Type System and Generics

### Using Generics
- **Rule** — Use generics for parametric polymorphism when you need the same logic over multiple types
- **Rule** — Constrain generic types with trait bounds to express required capabilities
- **Rule** — Avoid excessive generic parameters (typically 1-3 per function/type); multiple generics quickly become combinatorially complex
- **Rule** — Use associated types instead of multiple generic parameters when one type determines another
- **Rule** — Be aware that Rust uses monomorphization for generics, creating a copy of code for each concrete type; this increases binary size

### Trait Design and Usage
- **Rule** — Implement external traits on internal types to add functionality
- **Rule** — Use the newtype pattern (single-field tuple struct) to work around the orphan rule when needed
- **Rule** — Prefer trait objects (`dyn Trait`) for runtime polymorphism; use generics for compile-time polymorphism
- **Rule** — Ensure trait objects are object-safe (no generic methods, no `Self` return types, etc.)
- **Rule** — Use default generic type parameters to extend traits without breaking existing implementations
- **Rule** — Implement commonly used traits eagerly on public types (Clone, Debug, Display, Eq, Ord, Hash)
- **Rule** — Use sealed traits to prevent downstream implementations and maintain API stability

### Macro Design
- **Rule** — Use macros sparingly; prefer functions when possible since they're more composable and debuggable
- **Rule** — Document macro syntax and expansion clearly; provide examples
- **Rule** — Leverage macro hygiene (partially automatic for declarative macros) to prevent unintended name clashes
- **Rule** — In procedural macros, use `format_ident!` and similar utilities to avoid naming collisions
- **Rule** — Test macros extensively, including edge cases and unusual inputs
- **Rule** — Be mindful of compile-time impact; complex macros significantly increase compilation time
- **Rule** — Avoid macros that are harder to maintain than they're worth