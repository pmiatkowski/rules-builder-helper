## Scope & Variable Management

- **Prevent Variable Shadowing** — Use `no-shadow` to catch variables that obscure outer-scope variables with the same name.

- **Manage Catch Binding** — Configure `no-unused-vars` with `caughtErrors: "all"` to detect unused exception variables in `catch` clauses.

- **Restrict Global Scope** — Enable `no-var` to enforce modern `const`/`let` declarations instead of function-scoped `var` declarations.

- **Enforce Block Scope** — Use `block-scoped-var` to ensure variables are used only within their lexical scope blocks.

- **Prevent Redeclaration** — Enable `no-redeclare` to catch unintended variable redeclarations that hide earlier declarations.

- **Track Variable Usage** — Implement `no-use-before-define` to ensure variables are declared before use, preventing temporal dead zone errors.

- **Prevent Global Scope Declarations** — Use `no-implicit-globals` to disallow function declarations in the global scope of scripts.