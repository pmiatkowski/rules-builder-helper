## Component Extraction & @apply

- **@apply for Reusable Patterns** — Extract repeated utility class patterns into custom CSS classes using the `@apply` directive. This reduces duplication while maintaining the utility-first philosophy. Example: `.btn { @apply px-4 py-2 bg-blue-500 text-white rounded; }`.

- **Component-Based Architecture** — Prefer component-based frameworks (React, Vue, Svelte) over plain HTML/CSS to leverage Tailwind's reusability potential. Components eliminate style duplication and make design changes trivial.

- **Limit @apply Usage** — Avoid excessive `@apply` directives; use them strategically for frequently repeated patterns. Overuse can negate Tailwind's utility-first benefits and hide styling decisions in separate CSS files.

- **Compound Component Pattern** — Build complex UI components using compound component patterns where child components are only meaningful within a parent context. Use context and data attributes to coordinate styles across the component hierarchy.

- **Variant-Driven Component Props** — Create configurable components that accept variant props (e.g., `size`, `color`, `state`) and map these to predefined Tailwind class combinations stored in objects or constants.