## Error Handling

### Exception Handling Practices
- **Handle possible exceptions** — Always handle possible exceptions in asynchronous or error-prone code with try/catch or error boundaries
- **Do not swallow errors silently** — Never silently catch and ignore errors; log or propagate them where appropriate

### Custom Error Management
- **Use custom error classes** — Prefer using custom error classes that extend the built-in Error class for better error categorization
- **Use assertion functions** — Implement assertion functions for expected code invariants and runtime type checking