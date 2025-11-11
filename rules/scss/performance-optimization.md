## Performance and Optimization

- **Minimize Generated CSS** — Avoid creating unnecessary selectors through excessive nesting or over-using `@extend` to reduce file size.
- **Simplify Selectors** — Write simpler, more direct selectors instead of complex descendant chains to improve parsing speed.
- **Modular Files** — Split SCSS into separate module files that can be loaded conditionally to reduce initial CSS payload.
- **Remove Unused Styles** — Regularly audit and remove unused variables, mixins, and CSS rules to keep codebase lean.
- **Lazy Load Third-Party** — Import vendor styles only when needed; avoid loading entire frameworks if using only a few components.
- **Compress for Production** — Use minification and gzip compression for production CSS files to reduce download size.