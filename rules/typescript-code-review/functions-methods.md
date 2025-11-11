## Functions and Methods

### Function Design Principles
- **Keep functions focused** — Limit each function to a single responsibility; keep functions short and focused
- **Limit parameter count** — Avoid function declarations with more than three parameters; use objects for grouped parameters when necessary
- **Prefer pure functions** — Use pure functions without side effects for easier testing and maintenance

### Asynchronous Code Patterns
- **Use async/await** — Use async/await for asynchronous code instead of raw Promise chains for better readability and error handling

### Function Documentation
- **Document public functions** — Document the purpose and expected input/output of public functions with clear comments or JSDoc