## TypeScript-Specific Patterns

### Strict Typing Rules
- **Always declare types for variables and function parameters** - avoid `any` type completely
- **Explicitly type function return values** - helps with IDE autocomplete and catches errors early
- **Use strict mode in tsconfig.json** - enables strict null checks and other safety features
- **Avoid type inference for complex objects** - explicitly define shape for clarity

### Enum and Union Naming
- **Enums: PascalCase with descriptive name** - e.g., `enum UserRole`, `enum PaymentStatus`
- **Enum members: UPPER_SNAKE_CASE** - e.g., `UserRole.ADMIN_USER`, `PaymentStatus.PAYMENT_PENDING`
- **Union types: PascalCase with descriptive suffix** - e.g., `type UserStatus = 'active' | 'inactive'`
- **Literal unions with semantic meaning** - use descriptive values, avoid abbreviations

### Generic and Utility Type Naming
- **Generic type parameters: descriptive names prefixed with `T`** - e.g., `<TData>`, `<TError>`, `<TResponse>`
- **Single type parameter: use just `T` if context is clear** - e.g., `<T>` for generic container
- **Avoid long chains of generic parameters** - extract to named types if becomes complex
- **Utility type names: indicate transformation/purpose** - e.g., `UserWithoutPassword`, `OptionalUser`

### Error Handling and Custom Types
- **Error types: append `Error` suffix** - e.g., `ValidationError`, `NetworkError`, `AuthenticationError`
- **Error response: append `ErrorResponse` suffix** - e.g., `ApiErrorResponse`, `FormErrorResponse`
- **Status/State types: suffix with `Status` or `State`** - e.g., `RequestStatus`, `AuthState`, `UserState`