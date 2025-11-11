## Documentation and Comments

### Doc Comments

- **Document all exported identifiers** — Every exported function, type, constant, and variable must have a doc comment; this is mandatory for public APIs.
- **Start with the identifier name** — Doc comments should begin with the name of the identifier being documented (e.g., `// User represents a system user`, `// NewUser creates and returns a new User`).
- **Keep first sentence concise** — The first sentence of a doc comment appears in package documentation; make it self-contained and informative.
- **Add detailed descriptions when needed** — Provide additional context, parameters, and return value descriptions after the first sentence; use multiple paragraphs for complex documentation.
- **Document function parameters and return values** — Explain what each parameter does and what values are returned, especially for complex types (e.g., `// Returns an error if validation fails`).
- **Use `Deprecated:` for outdated identifiers** — Mark deprecated items with a `Deprecated:` paragraph explaining why and what to use instead.
- **Include examples in doc comments** — Use example code blocks (indented text) within doc comments to illustrate usage; this helps both users and godoc.
- **Document exported receiver methods** — Explain what methods do and any special behaviors or side effects (e.g., `// Close closes the underlying connection`).

### General Comments

- **Use `//` for single-line comments** — Single-line comments use `//` followed by a space; this is the Go standard.
- **Use `/* */` only for block comments** — Reserved for multi-line comments that apply to large code sections; avoid for simple explanations.
- **Explain why, not what** — Comments should explain the reasoning behind code, not just restate what the code does; assume readers understand Go syntax.
- **Keep comments close to relevant code** — Place comments immediately before the code they describe; avoid comments detached from their context.
- **Update comments when code changes** — Stale or incorrect comments are worse than no comments; keep documentation in sync with implementation.
- **Avoid obvious comments** — Don't comment obvious operations (e.g., `i++` doesn't need a comment); focus on non-obvious logic.
- **Use `// TODO`, `// BUG`, `// FIXME` for markers** — Mark incomplete or problematic code with standard markers followed by context (e.g., `// TODO: add error handling`, `// BUG(user): race condition here`).

### Package Documentation

- **Create `doc.go` for detailed package docs** — For packages requiring substantial documentation, place the package comment in a separate `doc.go` file.
- **Start package comments with `Package name`** — Begin with the package keyword and name (e.g., `// Package user provides user management functionality`).
- **Provide overview and usage examples** — Explain what the package does and include simple usage examples in the doc comment.
- **Keep package comments concise but complete** — Balance thoroughness with brevity; readers should understand purpose and key features quickly.