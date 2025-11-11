## Code Quality & Best Practices

- **Enforce Strict Equality** — Configure `eqeqeq` with `"always"` option to require `===` and `!==` instead of loose `==` and `!=` operators.

- **Require Semicolons** — Use `semi` rule with `"error"` and `"always"` options to enforce semicolon consistency across the codebase.

- **Prefer const** — Set `prefer-const` to encourage immutable variable declarations, only allowing `let` when reassignment is necessary.

- **Enforce Arrow Functions** — Use `prefer-arrow-callback` to replace anonymous function callbacks with concise arrow functions where appropriate.

- **Use Template Literals** — Enable `prefer-template` to suggest template literals over string concatenation for better readability.

- **Enforce Strict Mode** — Use `strict` with `"always"` for scripts or `"never"` for modules to enforce proper strict mode directives.

- **No Magic Numbers** — Configure `no-magic-numbers` to identify hardcoded numbers and require named constants for clarity and maintainability.

- **Enforce Radix Argument** — Use `radix` with `"always"` to require explicit radix in `parseInt()` calls avoiding base-10 assumptions.

- **Control Max Length** — Configure `max-len` with `code: 100` to enforce line length limits improving code readability.

- **Control Label Usage** — Use `no-labels` to discourage labeled statements and complex control flow with breaks to labels.

- **Disallow Bitwise Operators** — Use `no-bitwise` to catch mistaken bitwise operations (`&`, `|`, `^`) instead of logical operators.

- **Prevent Unary Operators** — Enable `no-unary-plus-plus` to encourage `+=1` over `++` for clarity and consistency.

- **Disallow Comma Operator** — Use `no-sequences` to catch unintended comma operations that can cause unexpected behavior.

- **Enforce Dot Notation** — Enable `dot-notation` to require `obj.property` instead of `obj["property"]` for better readability.

- **Control Ternary Operators** — Use `no-nested-ternary` to prevent complex nested conditional expressions that reduce readability.