## Advanced Type Patterns

### Discriminated Unions

- **Use literal type properties as discriminators** — Enable automatic type narrowing
- **Makes type narrowing automatic and type-safe** — Compiler narrows based on discriminant
- **Enables exhaustive checking with never** — Ensure all cases handled at compile time

### Branded Types

- **Create nominal types in structural type system** — Add uniqueness to structurally identical types
- **Use intersection with unique symbol for branding** — Make types incompatible by structure
- **Prevents mixing incompatible values of same structure** — Prevent semantic errors

### Template Literal Types

- **Use template literal types for string patterns** — Type-safe string templates
- **Combine with mapped types for powerful type transformations** — Advanced type generation
- **Useful for API routing and configuration keys** — Type-safe string manipulation
