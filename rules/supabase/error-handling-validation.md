# Error Handling & Validation

## Client-Side Validation
- **Validate before sending** — Validate all user input before sending to Supabase to provide immediate feedback
- **Use TypeScript for data shape** — Use TypeScript types to enforce data shape; leverage libraries like Zod for runtime validation
- **Sanitize user input** — Sanitize user input to remove potentially harmful characters
- **Implement custom error types** — Implement custom error types for consistent error handling across the application

## Server-Side Validation
- **Validate in Edge Functions** — Validate all inputs in Edge Functions and database functions before processing
- **Use appropriate HTTP status codes** — Use appropriate HTTP status codes: 400 for bad input, 404 for not found, 500 for server errors
- **Include helpful error messages** — Include helpful error messages in response bodies for debugging
- **Log errors for visibility** — Log errors to console for visibility in the Logs tab
- **Implement error boundaries** — Implement error boundaries in React to catch and handle unexpected errors gracefully

## Error Handling Patterns
- **Handle Supabase errors** — Handle errors returned from Supabase operations (FunctionsHttpError, FunctionsRelayError, FunctionsFetchError)
- **Transform to application errors** — Catch and transform Supabase errors into application-specific exceptions
- **Avoid silent failures** — Avoid silent failures; always provide clear error messages to users
- **Use early returns** — Use early returns and guard clauses to avoid deeply nested error handling
- **Implement fallback mechanisms** — Implement fallback mechanisms when Supabase operations fail unexpectedly