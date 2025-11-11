## Enums & Attributes (PHP 8.1+)

### Enums
- **Enum Usage** — Enums SHOULD be used instead of class constants for closed sets of values
- **Pure Enums** — Pure enums (no values) — e.g., `enum Status { case Pending; case Active; }`
- **Backed Enums** — Backed enums (with values) — e.g., `enum Priority: int { case Low = 1; case High = 3; }`
- **Case Naming** — Enum cases SHOULD be uppercase — e.g., `case CRITICAL`, `case PENDING`
- **Enum Methods** — Enums MAY have methods for behavior — e.g., `public function label(): string`

### Attributes
- **Attribute Usage** — Attributes (PHP 8.0+) SHOULD replace docblock annotations for metadata
- **Attribute Syntax** — Attributes MUST be preceded by `#[` and followed by `]`
- **Attribute Targets** — Attributes MAY be applied to classes, methods, properties, parameters, and constants
- **Custom Attribute Namespace** — Custom attributes SHOULD be placed in dedicated namespace — e.g., `App\Attributes\`
- **Reflection Processing** — Attributes SHOULD use reflection for runtime processing