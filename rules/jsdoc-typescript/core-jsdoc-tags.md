## Core JSDoc Tags

### Parameter Documentation
- **@param** (synonyms: `@arg`, `@argument`) — Describes function parameters; must include parameter name, optionally type in curly braces `{type}`, and description
- **Syntax**: `@param {type} paramName - Description of parameter`
- **Optional parameters** use square brackets: `@param {number} [times=1] - Optional parameter with default value`
- **Destructured parameters** should document each property individually when the object has specific structure requirements
- **Multiple types** can be specified: `@param {string|number} value - Can be string or number`
- **Repeatable parameters** use ellipsis: `@param {...string} items - Accepts multiple string arguments`

### Return Value Documentation
- **@returns** (synonym: `@return`) — Documents function return type and description
- **Syntax**: `@returns {type} - Description of returned value`
- **Complex return types** should document object properties: separate multiple return properties with structure documentation
- **Always specify return type** even if function returns `void` or `undefined` for clarity

### Error/Exception Handling
- **@throws** — Documents errors that may be thrown by the function
- **Syntax**: `@throws {ErrorType} - Description of when error is thrown`
- **Include specific error conditions** that trigger the exception (e.g., "when input parameter is null")
- **Document all possible exceptions** that calling code should be prepared to handle

### Type Definition Tags
- **@type** — Specifies type of a variable, constant, or property
- **Syntax**: `@type {type}` placed above variable declaration
- **Use @type with caution in TypeScript files**—TypeScript types are preferred; use only for complex scenarios where type annotation isn't sufficient
- **@typedef** — Creates custom type definitions for reuse across multiple documentation blocks
- **Syntax**: `@typedef {type} NamePath` - allows using custom types in @param and @returns tags
- **@callback** — Documents callback function type including parameters and return value; used when function accepts callbacks as parameters

### Template/Generic Types
- **@template** — Defines generic type parameters for functions or classes
- **Syntax**: `@template TypeName` for single generic or `@template TypeName1, TypeName2` for multiple
- **Specify constraints** when generics have type boundaries: `@template {Object} T`
- **Use @template for advanced typing** scenarios especially in utility functions and helper libraries

### Advanced Type Tags
- **@satisfies** — Specifies a type that satisfies a complex type constraint without explicitly declaring that type
- **Useful for type inference scenarios** where you want to verify code satisfies a type without changing actual types