## Type System and Variables

### Type Declarations

- **Use type aliases for clarity** — Create type aliases for domain concepts (e.g., `type UserID int`, `type Email string`) to improve code readability and type safety.
- **Use `struct` for grouped data** — Organize related data into structs; avoid using maps or slices for structured information.
- **Embed types for composition** — Use embedding to compose types and reuse behavior without inheritance (e.g., `type Admin struct { User; ... }`).
- **Use pointers for large structs** — Pass large structs by pointer to avoid copying; small structs (< ~128 bytes) can be passed by value.
- **Zero values should be valid** — Design types so their zero value is a valid, usable default (e.g., `string` defaults to `""`).

### Constants and Variables

- **Declare constants for magic values** — Replace hardcoded numbers and strings with named constants; this improves maintainability and readability.
- **Use `iota` for enums** — Generate enum values with `iota` for automatic numbering; this is more maintainable than manual values.
- **Prefer package-level constants and variables** — Keep package-level declarations at the top after imports; group related constants together.
- **Use underscore for unused variables** — Assign unused values to `_` (e.g., `_, err := someFunc()`) to avoid compiler warnings.
- **Declare variables with `var` for complex initialization** — Use `var x int` when the zero value is meaningful; use `:=` for straightforward assignments.