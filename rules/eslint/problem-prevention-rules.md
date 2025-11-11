## Problem Prevention Rules

- **No Undeclared Variables** — Enable `no-unused-vars` to catch undefined or unused variable references and prevent runtime errors from typos.

- **Enforce Array Callbacks** — Use `array-callback-return` to ensure array methods like `.map()`, `.filter()` have explicit `return` statements avoiding silent bugs.

- **Prevent Constructor Returns** — Enable `no-constructor-return` to catch erroneous `return` statements in constructor methods that violate JavaScript semantics.

- **Check Constant Expressions** — Enable `no-constant-binary-expression` to flag operations like `if (1 === 1)` that always evaluate to the same result.

- **Disallow Unreachable Code** — Use `no-unreachable` to detect code after `return`, `throw`, `break`, or `continue` statements that can never execute.

- **Prevent Duplicate Keys** — Enable `no-dupe-keys` to catch accidentally duplicated object properties and class members that override earlier declarations.

- **Control Flow Safety** — Enable `no-fallthrough` to require explicit control flow statements between `case` clauses in `switch` blocks.

- **Validate Regular Expressions** — Use `no-invalid-regexp` to catch syntax errors in regex patterns that would throw runtime errors.

- **Check Promise Executors** — Enable `no-promise-executor-return` to prevent returning values from Promise executor functions which have no effect.

- **Check Loop Conditions** — Enable `no-unmodified-loop-condition` to detect loops with conditions never changing (likely infinite loops).

- **Require Loop Updates** — Use `no-constant-condition` to catch infinite loops created by constant conditions.

- **Prevent Loop Function Issues** — Enable `no-loop-func` to avoid functions in loops that capture loop variables incorrectly.

- **Block Eval Usage** — Enable `no-eval` to prevent `eval()` and `Function()` constructor usage that poses security and performance risks.

- **Disallow Implied Globals** — Use `no-undef` to catch undefined global variables from typos or missing declarations.