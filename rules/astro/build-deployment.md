## Build & Deployment

- **Use astro build command** — Use `astro build` to create an optimized production build; output goes to the `dist/` directory by default
- **Configure appropriate adapter** — Configure the right adapter (e.g., Vercel, Netlify, Node.js) in `astro.config.mjs` for server-side rendering when needed
- **Use static hosting** — Deploy to static hosting (Netlify, Vercel, GitHub Pages) for static sites to maximize performance and security
- **Implement CI/CD pipelines** — Create CI/CD pipelines to automate building and deploying on code changes
- **Configure caching headers** — Set up caching headers to leverage browser and CDN caching for better performance
- **Test builds locally** — Use `astro preview` to test builds locally before deploying to production
- **Manage source maps** — Use source maps in development for easier debugging; disable in production builds for smaller file sizes
- **Handle environment variables** — Implement proper environment variable management for different deployment stages (development, staging, production)
- **Monitor deployed sites** — Track performance, errors, and user experience metrics for deployed sites