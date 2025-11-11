## Code Style and Patterns

### Control Flow

- **Use early returns for error handling** — Return immediately upon error; avoid nested if statements (guard clauses pattern).
- **Avoid deep nesting** — Deeply nested code is hard to read; refactor to reduce nesting levels, typically staying under 3-4 levels.
- **Keep indentation shallow** — Use early returns and guard clauses to keep code flat and readable.
- **Use switch statements for multiple conditions** — Replace long if-else chains with switch statements when comparing a single value against multiple options.
- **Avoid complex ternary operators** — Replace complex conditional expressions with if-else blocks for clarity; readability trumps brevity.

### Code Organization

- **Place important code first** — In file organization: license/build tags, package declaration, imports, constants, functions (starting with most important/exported).
- **Group related functions together** — Keep related functions close to each other; organize by functionality or logical flow.
- **Use blank lines for separation** — Separate logical sections of code with blank lines; improves readability and organization.
- **Limit file size** — While no hard limit exists, keep files under ~500-600 lines; split large files into focused modules.

### Performance Considerations

- **Preallocate slice capacity** — When building slices incrementally, preallocate capacity: `make([]Item, 0, expectedSize)` to avoid repeated allocations.
- **Use `strings.Builder` for string concatenation** — Avoid `+` operator in loops; use `strings.Builder` for efficient string building.
- **Minimize allocations in hot paths** — Reuse objects and buffers in performance-critical code paths; reduce garbage collection pressure.
- **Use sync/atomic for simple operations** — Atomic operations are faster than mutexes for simple value updates.

### Nil Checks and Assertions

- **Check for nil pointers** — Always validate pointer arguments before use; use guard clauses: `if ptr == nil { return err }`.
- **Use type assertions carefully** — Include the `ok` flag when asserting types: `v, ok := value.(Type)`; handle both success and failure cases.
- **Avoid bare type assertions** — Never use `v := value.(Type)` without the `ok` flag; this will panic if the assertion fails.
- **Be explicit about `nil` comparisons** — Use `if err == nil` or `if err != nil`; avoid implicit nil checks.