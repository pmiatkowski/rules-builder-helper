## Security Considerations

- **Validate all input** — Never trust user input; validate and sanitize all data from external sources.
- **Avoid hardcoded secrets** — Use environment variables or secure vaults for sensitive data; never commit credentials to version control.
- **Use cryptographic functions from `crypto/` packages** — Avoid implementing security logic; use standard library implementations.
- **Keep dependencies updated** — Regularly update dependencies to patch security vulnerabilities; use `go get -u` and monitor advisories.
- **Run security scanners** — Use tools like `gosec` to identify security issues in your codebase.
- **Sanitize SQL queries** — Use parameterized queries and ORM/database libraries; never concatenate SQL strings.