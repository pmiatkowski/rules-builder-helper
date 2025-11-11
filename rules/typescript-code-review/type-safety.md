## Type Safety

### Function Typing
- **Explicitly type function signatures** — Always explicitly type function arguments and return values, unless type inference provides complete clarity

### Type Selection and Usage
- **Avoid the any type** — Do not use the any type; prefer specific or union types for better type safety and developer experience
- **Use unknown for uncertain types** — Use unknown instead of any for values of uncertain types, with proper type narrowing and validation
- **Prefer interfaces for object shapes** — Use interfaces over type aliases for defining object shapes, except for unions or complex types

### Type Assertions and Non-null Assertions
- **Avoid non-null assertions** — Do not use non-null assertions (!) unless absolutely necessary and justified by context
- **Use type guards** — Implement proper type guards and assertion functions for type narrowing instead of casting