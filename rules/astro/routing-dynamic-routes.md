## Routing & Dynamic Routes

- **Use file-based routing** — Place files in `src/pages/` directory; file names directly correspond to URL paths
- **Create dynamic routes with brackets** — Use square brackets for dynamic routes (e.g., `[slug].astro` for single parameter, `[...slug].astro` for rest parameters)
- **Implement catch-all routes** — Use `[...404].astro` as a catch-all route for unmatched URLs; export an appropriate 404 handler or page
- **Understand route precedence** — Apply route precedence correctly: static routes > named parameters > rest parameters > alphabetical order
- **Create custom error pages** — Add a custom 500 error page with `500.astro` in `src/pages/` for unhandled server errors in SSR mode
- **Export HTTP method handlers** — Export HTTP method handlers (`export const get`, `export const post`, etc.) from API route files (`.ts` or `.js` in pages/)
- **Access route parameters** — Use the `Astro.params` object to access dynamic route parameters in page components
- **Access request URL** — Use the `Astro.url` object to access the full request URL, pathname, and query parameters