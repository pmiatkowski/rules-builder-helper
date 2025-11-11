## Performance Optimization

- **Prioritize static site generation** — Use `astro build` to pre-render pages at build time when possible (SSG)
- **Minimize JavaScript** — Use Astro's zero-JavaScript-by-default approach and hydrate only interactive components
- **Defer non-critical JavaScript** — Use the `defer` attribute in `<script>` tags to defer non-critical JavaScript
- **Use inline critical JavaScript** — Inline critical JavaScript and defer non-critical scripts to improve initial page load time
- **Implement proper caching** — Apply caching headers for static assets and configure CDN appropriately
- **Monitor Core Web Vitals** — Track LCP, FID, CLS and use Lighthouse for performance audits
- **Set performance budgets** — Establish performance budgets to track and prevent performance regressions
- **Use build-time data fetching** — Fetch data at build time instead of client-side whenever possible to reduce JavaScript
- **Implement server-side optimizations** — Apply server-side caching and response compression for improved server performance
- **Analyze bundle size** — Use build analysis tools to identify and remove unnecessary dependencies