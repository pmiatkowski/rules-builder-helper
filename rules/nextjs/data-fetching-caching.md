## Data Fetching & Caching

- **Automatic Caching** — Use `fetch()` in server components for automatic caching and request deduplication at the request level during rendering; `fetch()` in server components is inherently cached
- **Cache Control** — Explicitly control caching behavior with `cache` option: `fetch(url, { cache: 'force-cache' })` for persistent cache, `{ cache: 'no-store' }` for fresh data on every request
- **Segment Revalidation** — Set `revalidate` route segment config to control ISR: `export const revalidate = 3600` caches for 1 hour; `0` disables caching for that segment
- **Path Revalidation** — Use `revalidatePath()` to purge cache for a specific path; use `revalidateTag()` to invalidate cache for fetch requests tagged with specific strings
- **No Render Revalidation** — Never call `revalidatePath()` or `revalidateTag()` during render; these must be called in event handlers, Server Actions, or Route Handlers
- **Dynamic IO** — Enable Dynamic IO (experimental) with `experimental.dynamicIO = true` in `next.config.ts` to granularly control caching; allows per-component or per-function caching decisions
- **Cache Directive** — Use `'use cache'` directive within async server components (with Dynamic IO enabled) to cache specific operations; apply at component or function level for selective caching
- **Cache Life Duration** — Use `cacheLife()` function to specify cache duration for specific fetches: `await cacheLife({ until: 'revalidate', ttl: 3600 })` caches for 1 hour
- **Cache Tagging** — Use `cacheTag()` to tag fetch requests with identifiers for batch invalidation: `cacheTag('posts', 'user-123')` allows invalidating all related caches at once
- **Default Stale Time** — Default `staleTime` in Next.js 15 is `0`, meaning fresh data fetches on each navigation; configure globally in `next.config.ts` with `experimental.staleTimes`
- **Preload Pattern** — Preload data before rendering using preload pattern: define a separate preload function outside component, call it before rendering, then import and render component