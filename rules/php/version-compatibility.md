## Version Compatibility

### PHP 8.0+ Features Used
- **Constructor Promotion** — Constructor promotion (recommended)
- **Named Arguments** — Named arguments (for clarity)
- **Nullsafe Operator** — Nullsafe operator (`?->`) for safety
- **Match Expressions** — Match expressions (preferred over switch)
- **Union Types** — Union types for type flexibility
- **Attributes** — Attributes for metadata

### PHP 8.1+ Features (Use Conditionally)
- **Enums** — Enums for closed sets of values (preferred over constants)
- **Readonly Properties** — Readonly properties for immutable data
- **Fibers** — Fibers for concurrent code (advanced)
- **Intersection Types** — Intersection types for combined interfaces

### Deprecated Features to Avoid
- **Old Array Syntax** — Old array syntax `array()` - use `[]` instead
- **Else If Spelling** — `elseif` must be used, not `else if`
- **Switch Statements** — Switch statements - use match when possible
- **Dynamic Properties** — Dynamic properties without typed properties
- **Implicit Type Coercion** — Implicit type coercion - use strict types always