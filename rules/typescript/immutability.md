## Immutability

### Readonly Modifier

- **Use readonly modifier for class properties that shouldn't change after initialization** — Prevent accidental mutations
- **Use readonly for interface/type properties that are immutable** — Express immutability in type definitions
- **Apply readonly to array types when array shouldn't be modified: readonly T[]** — Prevent array mutations
- **Use ReadonlyArray<T> or readonly T[] for immutable arrays** — Both syntaxes achieve same result

### Const Assertions

- **Use as const to narrow types to literal values and make objects deeply readonly** — Maximum type precision
- **Apply const assertions to object literals for precise type inference** — Infer exact literal types
- **Use const assertions for arrays to infer tuple types with literal elements** — Create exact tuple types
- **Const assertions create readonly types automatically** — No need for explicit readonly modifiers
- **Prefer const assertions over explicit readonly for object literals** — More concise and powerful

### Const vs Let

- **Use const for variables that won't be reassigned** — Default to const
- **Use let only when variable will be reassigned** — Signal mutation intent
- **Never use var** — It has function scope issues and hoisting behavior
- **Const doesn't make objects immutable** — Only the binding is immutable, not object properties
