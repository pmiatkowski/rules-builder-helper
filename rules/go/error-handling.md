## Error Handling

### Basic Error Practices

- **Handle every error explicitly** — Never silently ignore errors; always check `if err != nil` unless business logic specifically permits ignoring an error.
- **Return errors from functions** — Functions that can fail should return an error as the last return value (e.g., `func Read() (data string, err error)`).
- **Use `nil` for no errors** — When a function succeeds, return `nil` as the error value; never return empty strings or placeholder values.
- **Return errors early** — Check for errors immediately after operations and handle them before proceeding with additional logic.
- **Wrap errors with context** — Use `fmt.Errorf` with the `%w` verb to wrap errors and add context (e.g., `return fmt.Errorf("processing failed: %w", err)`).
- **Create custom error types for domain errors** — Define custom error types for application-specific errors; this allows callers to handle different error categories.
- **Use `errors.Is()` for error comparison** — Use `errors.Is(err, targetErr)` to check for specific wrapped errors instead of equality checks.

### Error Logging and Reporting

- **Log errors with appropriate context** — Include relevant context in error logs (e.g., request ID, operation being performed); avoid bare error messages.
- **Log errors only once** — Avoid logging the same error multiple times as it propagates; handle logging at the boundary where the error is final.
- **Use error prefixes for origin identification** — Prefix errors with context about their source (e.g., `db.Query: connection failed`, `handler.ProcessUser: validation error`).
- **Separate error handling from error logging** — Handle errors in business logic and log them only at appropriate boundaries (e.g., in HTTP handlers or entry points).

### Error Variable Declaration

- **Define error variables for specific errors** — Declare reusable errors as package-level variables (e.g., `var ErrNotFound = errors.New("item not found")`).
- **Use `errors.New()` for simple errors** — Create simple errors with `errors.New()` for straightforward error messages without additional context.
- **Use `fmt.Errorf()` for formatted errors** — Use `fmt.Errorf()` to create errors with formatted strings and wrapped context.
- **Avoid ignoring errors in tests** — Always check errors in test code; use `t.Fatalf()` or `t.Errorf()` to report failures properly.