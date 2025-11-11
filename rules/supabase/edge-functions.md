# Edge Functions

## Development & Deployment
- **Use TypeScript by default** — Use TypeScript by default; write Edge Functions using Deno-compatible syntax
- **Develop fat functions** — Develop "fat functions" (fewer, larger functions) rather than many small ones for easier maintenance
- **Use Web APIs when possible** — Use Web APIs (fetch, WebSockets) instead of npm packages when possible
- **Store shared code** — Store shared code between functions in `supabase/functions/_shared/` and import using relative paths
- **Use hyphens in function names** — Use hyphens in function names (e.g., `my-function`) for consistency
- **Test before deployment** — Deploy functions using `supabase functions deploy` after local testing with `supabase functions serve`

## Error Handling in Edge Functions
- **Use try-catch blocks** — Use try-catch blocks to handle errors; return appropriate HTTP status codes
- **Include error context** — Include error context in JSON responses for client-side error handling
- **Log errors for debugging** — Log errors to console for debugging; visible in the Supabase dashboard Logs tab
- **Validate requests before processing** — Validate request headers and body before processing

## Authorization & Security
- **Default to JWT verification** — By default, Edge Functions require valid JWT in the authorization header
- **Only skip JWT for webhooks** — Use `--no-verify-jwt` flag only for webhook endpoints (e.g., Stripe webhooks); never for data modification
- **Validate JWT manually when skipped** — Validate JWT tokens manually if skipping JWT verification
- **Implement rate limiting** — Implement rate limiting on public endpoints to prevent abuse

## File I/O & Environment
- **Write only to /tmp directory** — Write files only to the `/tmp` directory; other locations are read-only
- **Access environment variables** — Access environment variables using `Deno.env.get()`
- **Clean up temporary files** — Clean up temporary files to avoid disk space issues