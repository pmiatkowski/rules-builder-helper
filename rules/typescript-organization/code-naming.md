## Code Naming Conventions

### Variable and Function Naming
- **Variables and functions: camelCase** - e.g., `userName`, `getUserById()`, `isLoading`
- **Boolean variables: use `is`, `has`, `can`, `should` prefixes** - e.g., `isAuthenticated`, `hasError`, `canDelete`, `shouldUpdate`
- **Avoid single-letter variable names except in loops** - use `i`, `j` for simple loops; otherwise spell out the variable
- **Function names should start with verbs** - e.g., `calculateTotal()`, `fetchUser()`, `validateEmail()`, `handleClick()`
- **Getter functions: use `get` prefix or none** - e.g., `getUserData()` or `userData()`; avoid redundant "get" for properties
- **Setter functions: use `set` prefix** - e.g., `setUserData()`, `updateUserData()`

### Class and Constructor Names
- **Classes: PascalCase** - e.g., `UserService`, `ApiClient`, `PaymentProcessor`
- **Class methods: camelCase** - e.g., `getUserById()`, `processPayment()`
- **Private class methods: prefix with underscore if necessary** - e.g., `_validateInput()`, `_setupEventListeners()`
- **Class properties: camelCase** - e.g., `userId`, `userName`, `isActive`
- **Private properties: underscore prefix** - e.g., `_cache`, `_internalState`

### Type and Interface Naming
- **Types: PascalCase** - e.g., `User`, `PaymentOptions`, `ApiResponse`
- **Interfaces: PascalCase (avoid `I` prefix)** - e.g., `UserService` not `IUserService`; use naming to avoid confusion
- **Never pluralize type names** - `User` for single or union of users, not `Users`
- **Response types: append `Response` suffix** - e.g., `UserResponse`, `ApiResponse`
- **Request/input types: append `Request` or `Input` suffix** - e.g., `CreateUserRequest`, `FilterInput`
- **Generic type parameters: use descriptive names, not T/U/V** - e.g., `<TData>`, `<TError>` instead of `<T>`, `<U>`

### Constant Naming
- **Global constants: UPPER_SNAKE_CASE** - e.g., `MAX_RETRIES`, `DEFAULT_TIMEOUT`, `API_BASE_URL`
- **Environment variables: UPPER_SNAKE_CASE** - e.g., `DATABASE_URL`, `REACT_APP_API_KEY`
- **Object constants: camelCase for keys** - e.g., `const config = { maxRetries: 3, timeout: 5000 }`
- **Enum members: UPPER_SNAKE_CASE** - e.g., `UserRole.ADMIN`, `PaymentStatus.PENDING`
- **Magic numbers: extract as named constants** - avoid hardcoding, improve readability and maintainability