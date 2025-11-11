## Naming and API Design

### Naming Conventions
- **Rule** — Use UpperCamelCase (PascalCase) for types (structs, enums, traits, type aliases) and enum variants
- **Rule** — Use snake_case for function and method names, local variables, struct fields, constants (consts and statics), and macro names
- **Rule** — Use SCREAMING_SNAKE_CASE for immutable constants (consts and statics)
- **Rule** — Use lowercase for package/crate names, using concatenated words without underscores (e.g., `mypackage` not `my_package`)
- **Rule** — Use raw identifiers (`r#keyword`) or trailing underscores for names that are Rust reserved keywords
- **Rule** — Favor clarity over brevity; avoid abbreviations unless universally understood (e.g., HTTP, XML)
- **Rule** — Maintain consistency throughout the codebase for uniform style

### Function and Method Naming
- **Rule** — Use `as_` prefix for cheap conversions that return a reference or borrowed type (e.g., `as_str()`)
- **Rule** — Use `to_` prefix for conversions that involve allocation or significant computation (e.g., `to_string()`)
- **Rule** — Use `into_` prefix for conversions that consume the input and return an owned type (e.g., `into_vec()`)
- **Rule** — Use `from_` constructor for explicit conversions; implement `From` trait for implicit conversions
- **Rule** — Getter names follow convention: prefer `field_name()` over `get_field_name()` (exceptions apply for boolean getters using `is_` or `has_`)

### Trait and Type Conventions
- **Rule** — Types that act as smart pointers or containers should implement common traits eagerly (Clone, Debug, Display, Serialize, Deserialize)
- **Rule** — Implement `Default`, `From`, `AsRef`, `AsMut` for appropriate type conversions
- **Rule** — Collections should implement `FromIterator` and `Extend` for consistency
- **Rule** — Avoid implementing `Deref` and `DerefMut` except for true smart pointer types
- **Rule** — Use associated types and generic parameters strategically; generics enable flexibility but increase code complexity
- **Rule** — Prioritize precise types over abstract trait objects where compile-time guarantees are needed

### Error Handling Naming
- **Rule** — Define error types with descriptive variant names; avoid relying on Display trait to convey meaning
- **Rule** — In production code, use enums with fully descriptive variant names over tuple variants
- **Rule** — For library functions, use custom error types rather than `()`, `String`, or generic error types
- **Rule** — Ensure error types are `'static` to allow downcasting; implement `Send + Sync + 'static` when thread-safe error handling is needed