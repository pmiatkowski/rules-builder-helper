## Security

- **Server-Side Operations** — Use `'use server'` directive for sensitive operations; keep secrets on server and never expose to client code
- **Secure Action IDs** — Create non-deterministic, unguessable server action IDs; Next.js automatically generates secure IDs that change between builds
- **Dead Code Elimination** — Disable dead code elimination warnings by default; Next.js removes unused server actions from client bundle to reduce size and improve security
- **Input Sanitization** — Sanitize all user inputs before using in database queries or rendering; use libraries like `zod` or `io-ts` for schema validation
- **Secure Cookie Usage** — Never store sensitive data in cookies without encryption; use secure, HTTP-only, same-site cookies for authentication tokens
- **CSRF Protection** — Implement CSRF protection for state-changing operations; use built-in Next.js protections or implement custom token validation
- **HTTPS Enforcement** — Use HTTPS in production; configure Content Security Policy (CSP) headers via middleware or `next.config.js`
- **Authorization Validation** — Validate user authorization inside server actions and route handlers before executing sensitive operations; do not rely on client-side checks
- **Environment Variables** — Use environment variables for API keys, database credentials, and secrets; never hardcode sensitive data
- **Rate Limiting** — Implement rate limiting on API routes to prevent abuse; use libraries like `ratelimit` or implement custom middleware