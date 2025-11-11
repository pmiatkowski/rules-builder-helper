## Error Handling

### Result and Option
- **Rule** — Return `Result<T, E>` for functions that can fail; use `Option<T>` for absence of value
- **Rule** — Prefer the `?` operator over `unwrap()` or `expect()` in production code, even in tests
- **Rule** — Use `match` for exhaustive error handling when different error types need different responses
- **Rule** — Chain operations using methods like `map()`, `and_then()`, `map_err()`, `or()`, `ok_or()` to avoid nested structures
- **Rule** — Use `map_or()` and `map_or_else()` for concise fallback handling
- **Rule** — Avoid `unwrap()` in library code; consider `Box<dyn Error>` or explicit error types instead

### Custom Error Types
- **Rule** — Define custom error enums with descriptive variant names for domain-specific errors
- **Rule** — Implement `std::fmt::Display` and `std::fmt::Debug` for all error types
- **Rule** — Implement `std::error::Error` trait for proper error handling
- **Rule** — Use `thiserror` crate for simplified error definitions with derive macros
- **Rule** — Use `anyhow` crate for dynamic error handling in applications; prefer custom errors in libraries
- **Rule** — For functions dealing with multiple error types, use `Box<dyn Error + Send + Sync + 'static>` or define a unified error enum
- **Rule** — Consider implementing `From<SpecificError>` to enable automatic error conversion with the `?` operator