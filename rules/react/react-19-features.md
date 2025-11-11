## React 19 Specific Features

- **Use Actions for form submissions** — Pass async functions to form action prop; handles loading state, errors, and form reset automatically
- **Leverage use() hook for promises** — Unwraps promise in component; can be called conditionally; enables async data-driven rendering
- **Implement async context with use()** — Access context asynchronously; works in async boundaries like Server Components
- **Use Server Components for data fetching** — Mark components with "use server" to run server-side; fetch data on server, pass to client components
- **Implement Document metadata with new APIs** — Use React 19's document.title, meta tag APIs in components; no need for separate head management
- **Use new resource loading functions** — preload(), preconnect(), prefetchDNS(), preinit() for optimization; start loading critical resources early
- **Implement transition features for updates** — Use useTransition for non-urgent updates; keeps urgent UI responsive while background updates process
- **Use experimental taint functions carefully** — experimental_taintObjectReference and experimental_taintUniqueValue prevent sensitive data reaching client; use for security-critical data