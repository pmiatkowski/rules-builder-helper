## Component Development

- **Use .astro file extension** — Create Astro components using the `.astro` file extension; the file consists of a frontmatter script and an HTML template
- **Destructure props from Astro.props** — Access passed data within components by destructuring props from `Astro.props` in the frontmatter
- **Use semantic HTML elements** — Maintain meaningful document structure with semantic elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`)
- **Keep components single-purpose** — Break complex components into smaller, reusable pieces; keep components focused and single-purpose
- **Use named slots** — Apply the `name` attribute to allow multiple content insertion points in layouts and wrapper components
- **Conditionally render slot content** — Use `Astro.slots.has()` to conditionally render sections only when content is provided to named slots
- **Import components in frontmatter** — Import components within the frontmatter using ESM syntax; import statements must be at the top of the script section
- **Build polymorphic components** — Use dynamic tags by accepting an `as` prop (renamed to `Element` as PascalCase) to render different HTML elements
- **Use class:list directive** — Apply `class:list` directive for dynamic class management; it automatically deduplicates and merges class arrays