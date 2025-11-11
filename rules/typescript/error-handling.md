## Error Handling

### Try/Catch

- **Wrap error-prone code in try/catch blocks** — Handle potential errors gracefully
- **Catch specific error types when possible** — Target specific exceptions
- **Re-throw errors after adding context when appropriate** — Preserve error chain
- **Use finally block for cleanup operations** — Ensure cleanup always runs

### Custom Errors

- **Create custom error classes extending Error** — Domain-specific error types
- **Include relevant context in error messages** — Provide debugging information
- **Use error codes or types for programmatic error handling** — Enable error type checking
- **Preserve original error stack traces when wrapping errors** — Maintain debugging context

### Type Guards for Errors

- **Use type guards to safely access error properties** — Type-safe error handling
- **Check error type with instanceof before accessing custom properties** — Verify error shape
- **Provide fallback error handling for unknown error types** — Graceful degradation
- **Use assertion functions to validate error shapes** — Type narrowing for errors
