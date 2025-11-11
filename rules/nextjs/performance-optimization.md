## Performance & Optimization

- **Image Component** — Use Next.js `Image` component from `next/image` instead of HTML `<img>` for automatic optimization, lazy-loading, and responsive images
- **Automatic Code Splitting** — Implement code splitting automatically by Next.js; each component and route is split at build time to minimize initial bundle size
- **Dynamic Imports** — Use dynamic imports with `next/dynamic` to lazy-load components that are not critical for initial page render; wrap with `Suspense` for loading state
- **Suspense Boundaries** — Use React `Suspense` boundaries to stream content as it resolves; server components can render asynchronously while client receives intermediate HTML
- **Parallel Rendering** — Enable parallel rendering in server components where possible; avoid waterfalls by fetching independent data concurrently
- **Minimize Client JavaScript** — Minimize client-side JavaScript by maximizing use of server components; only use client components when interactivity is required
- **Form Status Hook** — Use React 19's `useFormStatus` hook in client components to access form submission status for loading indicators
- **Route Prefetching** — Implement route prefetching with `next/link` component; `prefetch={true}` (default for links in viewport) prefetches route data
- **Core Web Vitals** — Monitor and optimize cumulative layout shift (CLS) and other Core Web Vitals using Lighthouse or Vercel Speed Insights