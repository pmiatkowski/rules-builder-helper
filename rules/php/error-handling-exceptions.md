## Error Handling & Exceptions

### Exception Handling
- **Exception Usage** — Exceptions MUST be used for error handling (not error codes or return values)
- **Specific Exception Catching** — Try-catch blocks SHOULD catch specific exceptions, not generic `Exception`
- **Multiple Catch Blocks** — Multiple catch blocks MAY target different exception types
- **PHP 8+ Multiple Exception Types** — PHP 8+ caught exceptions SHOULD use multiple types in single catch — e.g., `catch (InvalidArgumentException|LogicException $e)`

### Exception Best Practices
- **Custom Exception Extension** — Custom exceptions SHOULD extend `Exception` or `LogicException` appropriately
- **Clear Exception Messages** — Exception messages MUST be clear and informative
- **Context Inclusion** — Exceptions SHOULD include relevant context data
- **Global Exception Handler** — Global exception handler SHOULD be configured for uncaught exceptions
- **Error Logging** — Errors MUST be logged before displaying user-friendly messages

### Database Error Handling
- **PDO Exception Mode** — PDO connection MUST use `PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION`
- **Prepared Statements** — Database operations SHOULD use prepared statements — e.g., `$pdo->prepare("SELECT * FROM users WHERE id = ?")`
- **Parameter Binding** — PDO prepared statements MUST bind parameters properly
- **Native Prepared Statements** — Native prepared statements MUST be enabled — `PDO::ATTR_EMULATE_PREPARES => false`