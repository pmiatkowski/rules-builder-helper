## Security Best Practices

### Input Validation & Sanitization
- **Untrusted Input** — ALL user input MUST be treated as untrusted
- **Type and Format Validation** — Input MUST be validated against expected data type and format
- **Filter Usage** — Input SHOULD be sanitized using `filter_input()` with appropriate filters
- **Early Validation** — Validation logic SHOULD happen early in request processing
- **Error Message Security** — Error messages MUST NOT expose sensitive information

### SQL Injection Prevention
- **Prepared Statements** — Prepared statements (parameterized queries) MUST be used for all database queries
- **No Direct Concatenation** — User input MUST NEVER be concatenated directly into SQL
- **Named Parameters** — Parameter binding SHOULD use named parameters — e.g., `:userId`
- **Proper Execution** — PDO `execute()` MUST be called with properly bound parameters

### Cross-Site Scripting (XSS) Prevention
- **Output Escaping** — User-supplied data MUST be escaped before output — e.g., `htmlspecialchars($data, ENT_QUOTES, 'UTF-8')`
- **Display-time Escaping** — Output escaping MUST happen at display time (not input time)
- **Context-specific Escaping** — JavaScript context REQUIRES different escaping than HTML context
- **Avoid Eval** — Never use `eval()` or similar functions with user input

### General Security
- **Sensitive Data Protection** — Sensitive data MUST NOT be logged or displayed in debug output
- **File Permissions** — File permissions SHOULD restrict access to sensitive files/directories
- **Configuration Security** — Configuration files MUST be outside web root
- **Environment Variables** — Secrets (API keys, database passwords) MUST use environment variables
- **Dependency Updates** — Dependencies MUST be regularly updated for security patches