## Error Handling

- **Implement Error Boundaries for component errors** — Use React 19 onCaughtError and onUncaughtError hooks at root level for centralized error handling
- **Add strategic Error Boundaries** — Place boundaries around critical sections and externally-dependent components to isolate failures
- **Combine Suspense with Error Boundaries** — Suspense handles loading, Error Boundary handles errors; they work independently for complete state coverage
- **Provide error-specific fallback UI** — Show different error states for network failures vs validation errors vs server errors with appropriate messaging
- **Implement retry logic** — Offer retry buttons for recoverable errors (network timeouts, temporary failures); skip for permanent errors
- **Log errors for monitoring** — Send errors to monitoring service (Sentry, etc.) for visibility; include context (user, route, component) with error data
- **Handle async errors properly** — Catch promise rejections in useEffect; don't leave unhandled rejections in async operations