## App Router & File Conventions

- **App Directory Requirement** — All routes must exist within the `app` directory; each folder represents a route segment, with `page.tsx` or `page.ts` serving as the route component
- **Layout Files** — Use `layout.tsx` for shared UI and state within a route segment; layouts wrap page content and persist across navigation within their segment hierarchy
- **Error Boundaries** — Create `error.tsx` at route segment level to catch errors in child components and grandchildren; error boundaries propagate upward to nearest parent `error.tsx`
- **Global Error Handling** — Use `global-error.tsx` in the root `app` directory to handle errors in root layouts or templates; it requires manual error recovery UI
- **Loading States** — Create `loading.tsx` to display Suspense fallback UI while asynchronous rendering completes; use for immediate loading feedback
- **Template Files** — Use `template.tsx` for route-specific layouts that create a new instance for each navigation; differs from `layout.tsx` which persists instance across navigations
- **Not Found Pages** — Create `not-found.tsx` to handle undefined routes or explicitly return `notFound()` from a function; serves as custom 404 page
- **Dynamic Routes** — Use dynamic routes with `[param]` for single parameter matching; use `[...param]` for catch-all routes matching all remaining segments
- **Optional Catch-All Routes** — Use optional catch-all routes with `[[...param]]]` to match routes with zero or more segments; example: `[[...slug]]` matches `/`, `/a`, `/a/b`, etc
- **Route Precedence** — Predefined routes take precedence over dynamic routes, which take precedence over catch-all routes; order matters for route resolution