## Performance Optimization

- **Profile before optimizing** — Use React DevTools Profiler to identify actual bottlenecks; optimize highest-impact areas first
- **Minimize re-renders** — Ensure components only re-render when relevant props/state change; use keys properly for lists; avoid inline objects/arrays
- **Tree-shake unused code** — Import only needed exports; configure bundler for tree-shaking; removes unused code from bundle
- **Code split by route and feature** — Split bundle at route level; lazy load heavy features; reduces initial bundle size
- **Optimize images** — Use next/image or similar for automatic optimization; serve WebP format; lazy load below-fold images
- **Inline critical CSS** — Include essential styles for above-fold content in HTML head; defer non-critical stylesheets
- **Defer non-critical scripts** — Load third-party scripts asynchronously; use Partytown to offload them to web worker
- **Implement virtual scrolling** — For large lists, render only visible items; dramatically improves performance with 1000+ items
- **Use Suspense strategically** — Wrap independent data-fetching sections separately; prevents entire page blocking on slow requests