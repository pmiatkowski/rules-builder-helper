## API Routes & Route Handlers

- **Route Handler Files** — Use `route.ts` file inside `app/api` directory to define API endpoints; export functions named `GET`, `POST`, `PUT`, `DELETE`, etc. matching HTTP methods
- **Type-Safe Handlers** — Type route handlers with proper TypeScript to accept `NextRequest` and return `NextResponse` for type safety
- **Input Validation** — Validate and sanitize all incoming request data before processing; never trust client input
- **HTTP Status Codes** — Return appropriate HTTP status codes: `200` for success, `201` for creation, `400` for bad request, `401` for unauthorized, `404` for not found, `500` for server error
- **Dynamic API Routes** — Use dynamic routes in API with `[param]` syntax to create parameterized endpoints: `app/api/users/[id]/route.ts` serves `/api/users/123`
- **Catch-All Routes** — Use catch-all routes with `[...slug]` to handle variable-length URL paths; access parameters via `req.nextUrl.pathname`
- **Error Handling** — Implement proper error handling in route handlers with try-catch blocks; return error responses with descriptive messages
- **Middleware** — Use middleware (`middleware.ts` at root of `app` or `pages`) to execute code before requests complete; useful for authentication, logging, redirects
- **Matcher Configuration** — Define middleware `matcher` config to specify which routes the middleware applies to; example: `matcher: ['/dashboard/:path*']`