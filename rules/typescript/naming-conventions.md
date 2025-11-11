## Naming Conventions

### Variables and Functions

- **Use camelCase for variable names, function names, and method names** — Standard JavaScript convention
- **Start function names with verbs (get, set, create, update, delete, fetch, load)** — Express action intent
- **Use descriptive names that convey purpose and intent** — Self-documenting code
- **Avoid single-letter names except for loop counters (i, j, k) and common abbreviations** — Improve code readability

### Boolean Variables

- **Prefix boolean variables with is, has, can, should, will** — Examples: isLoading, hasError, canDelete
- **Make boolean names positive rather than negative when possible** — Avoid double negatives
- **Use descriptive names that make conditional logic clear** — Improve code comprehension

### Classes and Types

- **Use PascalCase for class names, interface names, type aliases, enum names** — Standard TypeScript convention
- **Use PascalCase for namespaces** — Though namespaces are discouraged in favor of ES modules
- **Prefix interfaces with I only in specific contexts** — Not a universal requirement
- **Use descriptive names that represent the abstraction** — Clear domain modeling

### Constants

- **Use UPPER_SNAKE_CASE for global constants and configuration values** — Distinguish true constants
- **Use camelCase for const variables that are not truly constant configuration** — Most const bindings
- **Group related constants in enums or const objects** — Organize related values

### Files and Directories

- **Use kebab-case for file and directory names** — Examples: user-service.ts, api-client.ts
- **Use camelCase for files when they export a single class/component matching the filename** — Alternative convention
- **Use PascalCase for React component files** — Example: UserProfile.tsx
- **Match filename to the primary export when exporting single item** — Improve discoverability
- **Use index.ts for barrel exports but avoid overusing them** — Balance convenience and clarity
