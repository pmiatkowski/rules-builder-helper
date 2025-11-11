## Security Best Practices

- **Treat all user input as untrusted** - Never insert user-provided data directly into the DOM; validate and sanitize on both client and backend
- **Avoid innerHTML bindings with dynamic content** - If necessary, use `DomSanitizer.sanitize()` with appropriate security context and audit the code path thoroughly
- **Never use eval() with user input** - This is an immediate security vulnerability and should never appear in production code
- **Use Content-Security-Policy HTTP headers** - Configure web server to whitelist trusted scripts and resources to prevent inline script injection
- **Bypass Angular security only when necessary** - Use functions like `bypassSecurityTrustHtml()` only when absolutely necessary and conduct full security audits
- **Avoid direct DOM manipulation** - Use Angular's templating system which provides built-in sanitization and security checks instead of `ElementRef` and native APIs
- **Sanitize dynamically bound styles and URLs** - Be aware of safe URL protocols (avoid `javascript:`) and prevent style expression injection