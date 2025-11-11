## Null and Undefined Handling

### Optional Chaining

- **Use optional chaining (?.) to safely access nested properties that may be null/undefined** — Prevent runtime errors
- **Use optional chaining for method calls (object?.method())** — Safely invoke methods on nullable objects
- **Use optional chaining for array access (array?.[index])** — Handle potentially undefined arrays
- **Combine with nullish coalescing for default values** — Create robust null handling patterns

### Nullish Coalescing

- **Use nullish coalescing operator (??) to provide default values for null/undefined** — Handle absence of value
- **Prefer ?? over || when you want to preserve falsy values (0, false, "")** — Avoid unintended defaults
- **Combine with optional chaining for robust null handling** — Create safe property access patterns

### Explicit Null Checks

- **Check for both null and undefined using value == null** — Intentional double equals for both cases
- **Use strict equality (=== null or === undefined) when you need to distinguish between them** — Precise null checking
- **Initialize variables to avoid undefined states when possible** — Prevent null-related bugs
- **Mark optional properties and parameters with ? syntax** — Explicit optionality in type definitions
