## Security

- **Escape dynamic content automatically** — React JSX automatically escapes values in curly braces; provides XSS protection by default for text content
- **Avoid dangerouslySetInnerHTML** — Never use without sanitization; when needed, sanitize with DOMPurify before insertion
- **Validate and sanitize user input** — Never trust user input; validate format, length, allowed characters; sanitize before display or database storage
- **Use CSRF tokens for mutations** — Include CSRF token in form submissions and API requests; validate server-side; configure SameSite cookies
- **Configure HttpOnly cookies** — Store authentication tokens in HttpOnly, Secure cookies; prevents client-side JavaScript access protecting against token theft
- **Set SameSite cookie attribute** — Use SameSite='Lax' or 'Strict' to prevent cross-site request forgery and cookie leakage to third-party sites
- **Implement Content Security Policy** — Configure CSP headers to restrict script sources, style sources, and other resources; mitigates XSS impact
- **Avoid inline event handlers** — Never use onclick="..." in HTML or function() => {} in JSX attributes for handler registration; use standard event handlers
- **Keep dependencies updated** — Run npm audit regularly; update React and dependencies promptly; audit new packages before installation
- **Use security headers** — Implement X-Frame-Options, X-Content-Type-Options, Strict-Transport-Security headers; configure CORS appropriately