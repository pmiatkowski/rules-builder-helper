## Modern TypeScript 5+ Features

### Const Type Parameters

- **Use const modifier on generic type parameters for literal type inference** — Preserve exact literal types
- **Enables inference of exact literal types without explicit as const** — Automatic literal narrowing
- **Useful for functions that preserve exact types of arguments** — Type-preserving functions

### Satisfies Operator

- **Use satisfies to validate type without widening inferred type** — Check type conformance
- **Ensures value matches interface while preserving literal types** — Best of both worlds
- **Useful for configuration objects and lookup tables** — Type-safe configurations

### Multiple Config Files

- **Extend multiple tsconfig.json files in extends array** — Compose multiple configurations
- **Last file in array takes precedence for conflicting options** — Clear precedence rules
- **Better for shared configurations across projects** — Reusable config modules

### Import Type Modifiers

- **Use type modifier in imports for type-only imports** — Explicit type-only imports
- **Helps bundlers eliminate type-only imports** — Better tree-shaking
- **Improves bundle size by removing unused type imports** — Smaller bundles
