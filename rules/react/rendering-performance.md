## Component Rendering & Performance

- **Remove unnecessary memoization** — React 19 Compiler handles most memoization; only use React.memo when you have verified performance issues through profiling
- **Implement virtual scrolling for large lists** — Use windowing libraries for lists with 100+ items; renders only visible items reducing DOM nodes significantly
- **Use key prop correctly** — Always provide stable, unique keys (database IDs) for list items; avoid array indices as keys for dynamic lists to prevent state mismatches
- **Lazy load routes and heavy components** — Use React.lazy() and Suspense to load components on-demand; reduces initial bundle size and improves Time to Interactive
- **Implement code splitting by route** — Most bundlers split automatically by route; manually split heavy features that aren't needed immediately
- **Optimize list rendering** — Add keys to each item, use indexes only for static lists, avoid inline functions that recreate on each render
- **Avoid inline object/array literals in props** — Define outside component to prevent referential changes triggering unnecessary child re-renders
- **Use React DevTools Profiler** — Regularly profile components to identify unnecessary re-renders; use Profiler tab to visualize render times