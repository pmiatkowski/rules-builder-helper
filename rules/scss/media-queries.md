## Media Queries and Responsive Design

- **Mobile-First Approach** — Start with base mobile styles, then use `min-width` media queries to progressively enhance for larger screens.
- **Breakpoint Variables** — Store breakpoint values in variables or a Sass map (e.g., `$breakpoint-sm: 576px;`) for consistency and easy updates.
- **Media Query Mixin** — Create reusable mixins for media queries to reduce repetition and improve maintainability.
- **Mixin with @content** — Use `@include mq(md) { /* styles */ }` pattern with `@content` to keep responsive styles near components.
- **Named Breakpoints** — Use semantic names for breakpoints (sm, md, lg) instead of pixel values in mixins for clarity.
- **Avoid @extend in Media** — Never use `@extend` within `@media` blocks; use mixins with `@content` for responsive styles instead.