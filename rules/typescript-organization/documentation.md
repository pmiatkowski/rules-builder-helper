## Documentation Standards

### JSDoc for Public APIs
- **Document all public functions with JSDoc** - explains purpose, parameters, return type, and usage
- **Document classes and exported types** - helps other developers understand contracts
- **Include `@param` tags for function parameters** - TypeScript can infer types, but JSDoc adds context
- **Include `@returns` tag for function return values** - clarifies what function produces
- **Include `@example` tags for complex functions** - shows typical usage patterns

### Internal Comments
- **Avoid obvious comments** - don't comment on what code clearly does
- **Comment the WHY, not the WHAT** - explain reasoning, business logic, or non-obvious decisions
- **Use `TODO:` for incomplete or future work** - e.g., `// TODO: optimize this loop for large datasets`
- **Use `FIXME:` for known issues** - e.g., `// FIXME: this workaround needed until API updated`