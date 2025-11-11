## Enums

### Enum Usage

- **Use enums for fixed sets of related constants** — Group related values
- **Prefer string enums over numeric enums for better debugging** — More explicit values
- **Use const enums for performance when values are inlined at compile time** — Zero runtime overhead
- **Be aware const enums are completely removed during compilation** — No runtime representation
- **Document enum members when purpose isn't obvious** — Improve clarity

### String vs Numeric Enums

- **String enums provide better debugging experience and runtime value visibility** — See actual values
- **Numeric enums auto-increment but are less explicit** — Implicit numbering
- **String enums don't have reverse mapping like numeric enums** — One-way mapping only
- **Choose based on use case** — Prefer string enums by default

### Alternatives to Enums

- **Consider using const objects with as const for simple cases** — More idiomatic JavaScript
- **Use union of literal types when enum features aren't needed** — Type-level only solution
- **Const objects are more idiomatic JavaScript and bundle better** — Better tree-shaking
