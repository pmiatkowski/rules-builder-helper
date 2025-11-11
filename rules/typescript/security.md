## Security

### Type Safety as Security

- **Use strict type checking to prevent type-related vulnerabilities** — Type safety reduces bugs
- **Validate external data with type guards before use** — Never trust external input
- **Don't trust any external input** — Validate and sanitize all external data
- **Use branded types for sensitive values** — Examples: passwords, tokens

### Avoiding Common Pitfalls

- **Never use eval() or Function constructor with dynamic strings** — Code injection vulnerability
- **Validate JSON parsing results with type guards** — Untrusted JSON can contain anything
- **Sanitize user input before displaying or storing** — Prevent XSS and injection attacks
- **Use prepared statements for database queries** — Prevent SQL injection with parameterized queries
