## Error Handling

- **Use middleware for global errors** — Implement application-wide error handling in SSR mode using middleware defined in `src/middleware.ts` with `defineMiddleware()`
- **Handle middleware errors** — Apply try-catch blocks in middleware to handle errors globally and return appropriate responses
- **Create custom error pages** — Design custom error pages: `404.astro` for not found errors and `500.astro` for server errors in SSR mode
- **Provide appropriate error messages** — Use descriptive error messages in development and sanitized messages in production
- **Log errors to external services** — Send errors to external error tracking services (e.g., Sentry) for monitoring and debugging
- **Validate user input** — Validate all user input and API responses before using them in templates or further processing
- **Handle API errors gracefully** — Manage API errors with appropriate HTTP status codes and user-friendly error messages
- **Test error scenarios** — Test error scenarios to ensure proper error handling and recovery