## Performance Optimization

- **Content Configuration for Purging** — Configure the `content` array in `tailwind.config.js` to scan all template files containing Tailwind classes. Example: `content: ['./src/**/*.{js,jsx,ts,tsx}']`. Incomplete paths result in unused styles being included or needed styles being purged.

- **PurgeCSS & Tree-Shaking** — Ensure your build process runs PurgeCSS to remove unused utility classes from the production CSS file. This dramatically reduces file size (often from MB to KB) and improves page load performance.

- **CSS Minification** — Minify and compress the final CSS output in production builds. Use your build tool's native optimization or dedicated minifiers to reduce HTTP transfer size and parsing time.

- **Avoid Dynamic Class Names** — Never dynamically construct class names (e.g., using string interpolation or template literals) because Tailwind's static analysis cannot detect them. Always use complete, static class names or use component props with predefined class combinations.

- **Lazy Load Components** — Split components into separate chunks and lazy-load them when needed. This prevents loading unnecessary styles for components not used on the current page, especially in large applications.