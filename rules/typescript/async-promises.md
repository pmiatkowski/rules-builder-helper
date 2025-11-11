## Async/Await and Promises

### Async/Await Usage

- **Prefer async/await over raw Promises for better readability** — More synchronous-looking code
- **Mark functions as async when they perform asynchronous operations** — Clear async intent
- **Always await Promise-returning functions** — Don't forget to await
- **Async functions always return Promises implicitly** — Automatic Promise wrapping

### Error Handling

- **Use try/catch blocks with async/await for error handling** — Structured error handling
- **Catch errors at appropriate level** — Not every await needs try/catch
- **Create custom error classes for domain-specific errors** — Semantic error types
- **Never leave catch blocks empty** — At minimum log the error
- **Use unknown type for caught errors and narrow with type guards** — Type-safe error handling

### Promise Patterns

- **Use Promise.all() to run multiple promises concurrently** — Parallel execution
- **Use Promise.race() for timeout implementations** — First-to-complete pattern
- **Use Promise.allSettled() when you need results from all promises regardless of success/failure** — Handle mixed results
- **Handle promise rejections** — Avoid unhandled promise rejections
- **Chain promises when operations depend on previous results** — Sequential async operations
