## Type System

### Type Annotations

- **Always explicitly declare types for function parameters and return values** — Ensure clear API contracts
- **Use type inference for variables when the type is obvious from initialization** — Reduce verbosity without sacrificing clarity
- **Prefer explicit return type annotations for public APIs and exported functions** — Improve documentation and refactoring safety
- **Add type annotations for complex object literals** — Improve readability
- **Use type annotations for arrays that will be populated later** — Prevent type widening issues

### Any Type Usage

- **Avoid using any type** — It defeats TypeScript's type safety
- **Use unknown instead of any when type is uncertain** — Requires type checking before use
- **Use never for functions that never return or values that should never occur** — Express impossible states
- **If any is unavoidable, add an eslint-disable comment with justification** — Document why type safety is bypassed
- **Consider using generic types instead of any** — Maintain type safety while allowing flexibility

### Type vs Interface

- **Use interface for object shapes that may be extended or implemented** — Better for extensible contracts
- **Use type for unions, intersections, primitives, tuples, and complex type transformations** — More flexible type definitions
- **Use interface when you need declaration merging capability** — Extend third-party types
- **Use type for defining function signatures with unions or conditional types** — Better support for advanced patterns
- **Prefer interface for public API definitions** — Show better error messages
- **Use type with utility types like Partial, Pick, Omit, Record** — More ergonomic with mapped types

### Union and Intersection Types

- **Use union types (|) when a value can be one of several types** — Express alternative possibilities
- **Use intersection types (&) to combine multiple types into one** — Compose type definitions
- **Order union types from most specific to least specific** — Improve type narrowing
- **Use discriminated unions with literal types for type-safe state management** — Enable exhaustive checking
- **Avoid excessive union types that make code hard to understand** — Keep unions manageable

### Utility Types

- **Use Partial<T>** — Make all properties optional
- **Use Required<T>** — Make all properties required
- **Use Readonly<T>** — Make all properties read-only
- **Use Pick<T, K>** — Create type with subset of properties
- **Use Omit<T, K>** — Create type without specified properties
- **Use Record<K, T>** — Create object type with specific key and value types
- **Use Exclude<T, U>** — Exclude types from union
- **Use Extract<T, U>** — Extract types from union
- **Use NonNullable<T>** — Exclude null and undefined
- **Use ReturnType<T>** — Get return type of function
- **Use Parameters<T>** — Get tuple of function parameter types

### Generic Types

- **Use generics to create reusable components that work with multiple types** — Enable type-safe reusability
- **Name generic type parameters descriptively when they represent specific concepts** — Improve code clarity
- **Use single uppercase letters (T, U, V) for simple generic parameters** — Follow convention for simple cases
- **Constrain generics with extends when type needs specific properties** — Ensure type safety
- **Provide default types for generic parameters when appropriate** — Improve API ergonomics
- **Use generic constraints to ensure type safety while maintaining flexibility** — Balance safety and reusability
- **Avoid over-generalization** — Use generics only when needed for reusability

### Type Guards and Narrowing

- **Use typeof for primitive type checks** — Check string, number, boolean, symbol, undefined, function
- **Use instanceof for class instance checks** — Verify object prototype chain
- **Use in operator to check for property existence** — Narrow based on property presence
- **Create custom type guard functions with parameterName is Type return signature** — Build reusable type checks
- **Use discriminated unions with literal type properties for type narrowing** — Enable automatic narrowing
- **Leverage control flow analysis for automatic type narrowing in if/else blocks** — Let compiler narrow types
- **Use switch statements with discriminated unions for exhaustive type checking** — Ensure all cases handled
- **Add never type checks to ensure all cases are handled** — Catch missing union members at compile time
