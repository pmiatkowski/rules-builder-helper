## Classes and Objects

### Class Member Visibility
- **Mark class member access levels** — Clearly mark class properties and methods as public, private, or protected for clear intent
- **Use readonly for immutable properties** — Use readonly for properties that should not change after initialization

### Object Design Patterns
- **Prefer composition over inheritance** — Use composition instead of inheritance; avoid deep inheritance chains for better maintainability
- **Avoid exposing mutable internals** — Do not expose mutable objects or arrays directly; use defensive copies if needed