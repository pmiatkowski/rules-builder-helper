## Interfaces and Types

### Interface Definition

- **Define clear contracts for object shapes** — Express expected structure
- **Use optional properties (?) for properties that may not exist** — Explicit optionality
- **Document complex interfaces with JSDoc comments** — Improve understanding
- **Extend interfaces to create specialized versions** — Interface inheritance
- **Keep interfaces focused on related properties** — Cohesive type definitions

### Type Aliases

- **Use for complex type definitions, unions, intersections** — More flexible than interfaces
- **Create semantic type names that convey meaning** — Self-documenting types
- **Use type aliases to simplify complex generic types** — Improve readability
- **Avoid circular type references** — Can cause compilation issues

### Declaration Merging

- **Leverage interface declaration merging when extending third-party types** — Augment external types
- **Avoid declaration merging in application code** — Prefer explicit extension
- **Use module augmentation to extend external modules safely** — Extend libraries properly
