## Performance

### Type System Performance

- **Prefer interfaces over complex intersection types for better compilation performance** — Faster type checking
- **Avoid deeply nested conditional types when possible** — Reduces compiler work
- **Use type annotations to help compiler avoid expensive inference** — Explicit types are faster
- **Enable strictFunctionTypes for faster type checking** — Optimized checking
- **Use incremental compilation for faster rebuilds** — Cache compilation results

### Runtime Performance

- **Use const enums to inline values and eliminate runtime overhead** — Zero runtime cost
- **Avoid unnecessary type assertions and type guards** — Reduce runtime checks
- **Be mindful of decorator overhead if using experimental decorators** — Decorators add runtime cost
- **Consider bundle size impact of type-only imports** — Use import type to eliminate types from bundles

### Build Optimization

- **Enable skipLibCheck to skip type checking of declaration files** — Faster compilation
- **Use project references for large monorepos** — Modular compilation
- **Configure appropriate module resolution strategy** — Optimize for your environment
- **Use incremental builds during development** — Faster recompilation
- **Optimize tsconfig include/exclude patterns** — Only compile what's needed
