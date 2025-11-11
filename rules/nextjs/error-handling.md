## Error Handling

- **Error Boundary Files** — Use `error.tsx` file at route segment level to create error boundaries; place at the same level as `page.tsx` to catch errors in children
- **Boundary Limitations** — Error boundaries catch errors during rendering and in lifecycle methods but **not** in event handlers; handle event handler errors with try-catch
- **Error Propagation** — Errors propagate upward to the nearest parent error boundary; create nested error boundaries at different route levels for granular control
- **Global Error Handler** — Use `global-error.tsx` in root `app` directory to catch unhandled errors in root layouts; this file must export a client component with error recovery UI
- **Custom Error Components** — Create a custom error component by exporting a React component from `error.tsx` that receives `error` and `reset` function as props
- **Internal Error Rethrowing** — Import and use `unstable_rethrow()` to rethrow Next.js internal errors in App Router for advanced error handling scenarios
- **External Logging** — Log errors to external services (e.g., Sentry, LogRocket) within error boundary components or in API route error handlers
- **Server Action Error Handling** — For expected errors in server actions, avoid try-catch blocks; instead throw errors explicitly and handle them with `useActionState`
- **User-Friendly Fallbacks** — Provide fallback UI in error boundaries that informs users of the problem; include reset button to retry failed operations