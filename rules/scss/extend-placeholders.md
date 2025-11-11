## @extend and Placeholders

- **Prefer Mixins Over @extend** — Use `@mixin` and `@include` instead of `@extend` for better flexibility and to avoid selector explosion.
- **Use Placeholder Selectors** — Create placeholder selectors (`%placeholder`) for reusable style patterns and extend them sparingly.
- **Single Placeholder Per Context** — Define only one Sass rule per placeholder selector to keep extended selectors predictable and minimal.
- **Avoid Media Query Issues** — Never use `@extend` inside `@media` blocks; use mixins with `@content` instead for responsive design.
- **Avoid Framework Extension** — Do not extend classes from external CSS frameworks; create placeholder selectors and extend those instead.
- **Minimize @extend Usage** — Extend selectors as few times as possible to keep compiled CSS file size manageable and prevent selector bloat.