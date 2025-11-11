## Styling

- **Use scoped CSS** — Apply scoped CSS with the `<style>` tag in `.astro` components; styles automatically scope to that component and don't leak globally
- **Leverage global styles appropriately** — Import CSS files in layout components or the astro.config.mjs configuration for global styles
- **Use CSS custom properties** — Implement CSS variables for theming and repeated values to maintain consistency
- **Implement responsive design** — Use CSS media queries and mobile-first approach (start with mobile, enhance for larger screens)
- **Use Tailwind CSS integration** — Use Tailwind CSS with the official `@astrojs/tailwind` integration when available; avoid the `@apply` directive for maintainability
- **Avoid inline styles** — Use `<style>` blocks or external stylesheets instead of inline styles
- **Use CSS preprocessing when needed** — Apply CSS preprocessing (Sass, Less) through Astro's native support if needed, but prefer plain CSS with custom properties
- **Follow BEM methodology** — Use lowercase selectors and hyphenated class names following BEM methodology for complex styling (e.g., `.card__title--active`)