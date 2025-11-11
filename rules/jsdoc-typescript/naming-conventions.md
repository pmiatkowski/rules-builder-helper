## Naming Conventions

### Variable & Function Names
- **Use camelCase for all variables, functions, methods, and properties** — `myVariable`, `calculateTotal`, `getUserName`
- **Names should communicate intent** — avoid abbreviations unless universally understood (`id`, `url`)
- **Variable names should be nouns** — `userData`, `isLoading`, `errorMessage`
- **Function names should be verbs or verb phrases** — `calculateSum()`, `handleClick()`, `fetchData()`
- **Boolean properties should use `is`, `has`, `can`, or `should` prefixes** — `isActive`, `hasError`, `canDelete`

### Class & Type Names
- **Use PascalCase for all classes, interfaces, types, and enums** — `MyClass`, `UserData`, `ErrorHandler`
- **Names should be nouns or noun phrases** — `User`, `DataProcessor`, `RequestHandler`
- **Generic type parameters use single uppercase letters** — `T`, `K`, `V` for simple cases; `TInput`, `TOutput` for clarity
- **No prefixes like `I` for interfaces** (e.g., avoid `IUser`, use `User` instead) — modern TypeScript and IDEs make type kind obvious

### Constants
- **Use PascalCase for exported constants** — `const MAX_RETRIES = 3`, `const API_URL = "..."`
- **Use UPPER_SNAKE_CASE for legacy constants** in some codebases, but PascalCase is increasingly standard
- **Constants should be descriptive** — `MAX_TIMEOUT` not just `MAX` or `TIMEOUT`
- **Group related constants** with common prefix for organization

### File Naming
- **Use kebab-case for file names** — `user-service.ts`, `form-validator.ts`
- **Align file name with primary export** when exporting single class/function
- **Use descriptive names** indicating purpose or content
- **Consistency matters more than specific convention** — choose one style and maintain across project