## Security Best Practices

### Code Security
- **Avoid dynamic code execution** — Avoid direct use of eval or Function constructors to prevent code injection vulnerabilities
- **Sanitize external input** — Sanitize and validate all external input, especially in web-facing code

### Data Protection
- **Never expose sensitive data** — Never expose sensitive data (e.g., secrets, credentials) in code or version control

### Dependency Security
- **Update dependencies regularly** — Regularly update dependencies to patch known vulnerabilities