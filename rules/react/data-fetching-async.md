## Data Fetching and Async Patterns

- **Use async/await with useEffect IIFE** — Wrap async functions in an immediately invoked function expression inside useEffect since useEffect cannot be async itself
- **Implement proper error handling** — Always use try/catch blocks around async operations; manage loading and error states separately for clear UX feedback
- **Leverage React 19 Actions** — For server-side mutations, use Actions which handle pending states, errors, and automatic form resets without boilerplate
- **Apply React 19 server components for data** — Use server components to fetch data server-side, then pass to client components; reduces client-side data fetching complexity
- **Use preload pattern for optimization** — Call preload() functions before rendering components to start data fetching early; combine with Suspense for smooth loading
- **Implement parallel vs sequential fetching strategy** — Fetch independent data in parallel for performance; use sequential only when one request depends on another
- **Use React cache() for data deduplication** — Cache() automatically deduplicates multiple requests for same data within single render; works across server and client
- **Handle Suspense with Error Boundaries** — Combine Suspense boundaries for loading states with Error Boundaries for error handling; they work independently to manage different states