## API Routes & Server-Side Logic

- **Export HTTP method handlers** — Export HTTP method handlers from files in `src/pages/api/` (e.g., `export const get`, `export const post`)
- **Type API route handlers** — Use `APIRoute` type from `astro` for full type safety in API route handlers
- **Access request data** — Access request data through the context parameter passed to route handlers
- **Return proper HTTP responses** — Return appropriate HTTP status codes and content-type headers in API responses
- **Validate requests** — Implement request validation in API routes before processing data
- **Use middleware for auth** — Apply middleware to handle authentication and authorization across API routes
- **Document API endpoints** — Document API endpoints with comments describing parameters, return values, and error scenarios
- **Implement security measures** — Add rate limiting and security measures to protect API routes from abuse
- **Handle environment variables** — Use `.env` files for sensitive configuration (API keys, database URLs) and access via `import.meta.env`
- **Configure CORS headers** — Implement CORS headers when the API is consumed from different domains