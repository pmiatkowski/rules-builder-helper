## Decorators

### Decorator Usage

- **Enable experimentalDecorators in tsconfig.json** — Required for decorator support
- **Use decorators for cross-cutting concerns** — Examples: logging, validation, caching
- **Keep decorators focused on single responsibility** — One concern per decorator
- **Document decorator behavior and side effects** — Explain what decorator does

### Decorator Types

- **Class decorators for class-level metadata and modifications** — Modify class constructor
- **Method decorators for method interception and enhancement** — Wrap method behavior
- **Property decorators for property metadata and validation** — Add property metadata
- **Parameter decorators for parameter-level metadata** — Mark parameter metadata

### Decorator Best Practices

- **Use decorator factories for configurable decorators** — Enable decorator parameters
- **Be mindful of execution order when stacking decorators** — Bottom-up execution for methods
- **Test decorators thoroughly as they can be hard to debug** — Ensure proper behavior
- **Consider performance implications of runtime decorators** — Decorators add overhead

### TypeScript 5.0 Decorators

- **TypeScript 5.0 implements new ECMAScript decorator standard** — Stage 3 proposal
- **More powerful and aligned with JavaScript standard** — Standard-compliant decorators
- **Breaking changes from experimental decorators** — Not backwards compatible with experimental decorators
