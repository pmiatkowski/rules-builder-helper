## SCSS Features and Operators

- **Arithmetic Operations** — Use SCSS math operations (`+`, `-`, `*`, `/`) for calculations within SCSS, but ensure compatibility with CSS `calc()` when needed.
- **List Operations** — Use SCSS lists with `map-get()`, `nth()`, `length()` functions for managing complex data structures like breakpoints.
- **Conditional Logic** — Use `@if`, `@else if`, `@else` for conditional styling based on variable values or configuration.
- **@each Loops** — Use `@each` to iterate over lists or maps for generating utility classes or variant styles dynamically.
- **@for Loops** — Use `@for` loops for numeric iterations (e.g., generating grid columns or spacing scales) with caution to avoid bloat.
- **Avoid Complex Logic** — Keep SCSS logic simple and focused on style generation; move complex calculations to JavaScript.