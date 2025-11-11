## Functions and Methods

### Function Design

- **Keep functions small and focused** — Functions should do one thing well; if a function is large or complex, consider breaking it down.
- **Use short parameter lists** — Limit function parameters to 2-3 for clarity; use structs for more complex parameter sets.
- **Return errors as the last value** — Functions that can fail should return error as the final return value (e.g., `func Process(input string) (output string, err error)`).
- **Use multiple return values for clarity** — Go allows multiple return values; use them to return both results and errors or multiple related values.
- **Avoid named return values in complex functions** — Named returns are useful for documentation but can obscure control flow in complex functions; use sparingly.
- **Design for composition** — Write functions that can be combined; use higher-order functions and functional composition patterns when appropriate.

### Method Design

- **Use value receivers for immutable types** — If a method doesn't modify the receiver, use `func (u User)` (value receiver) instead of `func (u *User)`.
- **Use pointer receivers for mutable types** — If a method modifies the receiver, use `func (u *User)` (pointer receiver) to ensure modifications are visible to callers.
- **Be consistent with receiver types** — All methods on a type should use the same receiver type (either all value or all pointer) for clarity.
- **Use short receiver names** — Method receivers typically use 1-2 letter abbreviations (e.g., `func (u *User)`, `func (db *Database)`).

### Function Parameters and Return Values

- **Request interfaces, not concrete types** — Function parameters should request interfaces for flexibility (e.g., `func Save(w io.Writer)` instead of `func Save(f *os.File)`).
- **Use parameter objects for many arguments** — When functions need many parameters, use a struct to group related values (e.g., `type Config struct { ... }`).
- **Document parameter expectations** — Clarify constraints on parameters in doc comments (e.g., "name must not be empty", "capacity must be positive").
- **Return errors explicitly** — Don't use boolean `ok` flags for function success/failure; return errors for failing operations.
- **Use `error` as the return type, not interface{}** — Always use the `error` interface for errors, not empty interface or custom error interfaces.