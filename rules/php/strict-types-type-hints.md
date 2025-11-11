## Strict Types & Type Hints

### Type Declaration
- **Strict Types Requirement** — `declare(strict_types=1);` MUST be declared in every file that uses type hints
- **Parameter Type Hints** — All function/method parameters SHOULD have explicit type hints when possible
- **Return Type Declarations** — Return types MUST be declared on all public/protected methods in modern codebases
- **Nullable Types** — Nullable types SHOULD use the `?` prefix — e.g., `?string`, `?User`
- **Union Types** — Union types SHOULD be used when a parameter can accept multiple types — e.g., `int|float`, `string|array`

### Type Hints Usage
- **Primitive Types** — Primitive types: `int`, `float`, `string`, `bool`, `array`, `object`, `mixed`
- **Specific Type Preference** — Specific types: Prefer specific types (e.g., `int`) over `mixed`
- **Class/Interface Types** — Class/interface types: Use fully qualified class names or imported aliases — e.g., `User`, `LoggerInterface`
- **Return Type Spacing** — Return type MUST have one space after the colon — e.g., `function getValue(): string`

### Array Type Hints
- **Typed Arrays** — Typed arrays SHOULD specify key and value types — e.g., `array<string, User>`, `list<int>` (PHP 8.1+)
- **Generic Syntax** — Array collections MAY use generic syntax for clarity in documentation
- **Variadic Parameters** — Variadic parameters use `...` prefix — e.g., `function process(...$items)`