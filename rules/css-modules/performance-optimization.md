## Performance & Optimization

- **Focused Modules** — Keep CSS Module files small and focused on a single component; large files reduce performance benefits of scoping
- **Dead Code Elimination** — Avoid unused CSS by removing dead code during development; modern bundlers support automatic dead code elimination at the component level
- **Bundle Optimization** — Use PurgeCSS or similar tools to remove unused selectors from final build output when combining multiple module files
- **Code Splitting** — Minimize the number of CSS files loaded per page by using code splitting; load CSS only for components that are rendered
- **Bundle Size Monitoring** — Analyze bundle size regularly; aim for under 150KB total CSS to maintain optimal performance