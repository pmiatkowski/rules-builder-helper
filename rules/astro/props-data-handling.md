## Props & Data Handling

- **Define explicit prop types** — Define props with explicit types in the Props interface; use optional props with the `?` operator when needed
- **Provide default prop values** — Set default values for props using destructuring assignment in the Astro.props destructuring (e.g., `const { count = 0 } = Astro.props`)
- **Use standard attribute syntax** — Pass data to components using standard HTML attribute syntax when calling the component in templates
- **Use getStaticPaths for dynamic routes** — Export `getStaticPaths()` function from dynamic route pages to pre-render routes at build time
- **Return params and props structure** — Return an array of objects from `getStaticPaths()` with `params` (route parameters) and `props` (data for the page) keys
- **Fetch data at build time** — Use the global `fetch()` function in the frontmatter to fetch data at build time; this data becomes available to the template
- **Load local files with Astro.glob** — Use `Astro.glob()` to load local files (Markdown, JSON, etc.) dynamically; this is a build-time operation for static site generation
- **Specify complete route data** — Always specify params and props when using dynamic routes with multiple pages to avoid missing data or routes