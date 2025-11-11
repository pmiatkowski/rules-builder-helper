## Functions

### Function Declaration

- **Keep functions small and focused** — Under 20-30 lines when possible
- **Each function should have a single, well-defined purpose** — Follow Single Responsibility Principle
- **Extract complex logic into smaller utility functions** — Improve testability and reusability
- **Prefer pure functions without side effects when possible** — Easier to test and reason about

### Parameters

- **Limit function parameters to 3-4 maximum** — Reduce cognitive load
- **Use object parameter pattern (options object) for functions with many parameters** — Named parameters pattern
- **Provide default parameter values instead of checking for undefined** — Cleaner code
- **Use destructuring for object parameters** — Access only needed properties
- **Mark optional parameters with ? after parameter name** — Explicit optionality
- **Place optional parameters after required parameters** — TypeScript requirement

### Return Types

- **Always specify return types for exported functions and public methods** — API contract clarity
- **Use void for functions that don't return a value** — Explicit no-return intent
- **Use never for functions that never return** — For functions that throw errors or infinite loops
- **Return consistent types** — Avoid returning different types based on conditions when possible

### Arrow Functions

- **Use arrow functions for short, simple functions (one-liners)** — Concise syntax
- **Use traditional function declarations for complex functions with multiple statements** — Better readability
- **Use arrow functions for callbacks and inline functions** — Common pattern
- **Arrow functions don't have their own this binding** — Use when this context matters

### Function Overloads

- **Provide multiple function signatures for different parameter combinations** — Improve type safety
- **Place overload signatures before implementation signature** — TypeScript requirement
- **Implementation signature should be compatible with all overload signatures** — Ensure type safety
- **Use function overloads to improve API ergonomics** — Better developer experience
