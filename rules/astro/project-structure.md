## Project Structure & Organization

- **Use standard Astro project structure** — Organize files in `src/pages/`, `src/components/`, `src/layouts/`, `src/styles/`, `public/`, with configuration files at project root
- **Organize components by feature** — Create subdirectories within `src/components/` for scalability (e.g., `components/ui/`, `components/forms/`, `components/navigation/`)
- **Use descriptive layout names** — Place reusable page templates in `src/layouts/` with clear naming (e.g., `BaseLayout.astro`, `BlogPostLayout.astro`)
- **Organize content collections** — Use `src/content/` directory for content collections organized by collection type, each as a separate subdirectory
- **Create component exports** — Add an `index.ts` file in `src/components/` to export all components for cleaner imports throughout the project
- **Store static assets appropriately** — Place static assets (fonts, favicons, PDFs, robots.txt) in `public/` directory; these bypass the build pipeline
- **Keep configuration at root** — Store configuration files (`astro.config.mjs`, `tsconfig.json`) at the project root for easy discoverability