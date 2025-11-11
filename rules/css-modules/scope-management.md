## Scope Management

- **Explicit Local Scoping** — Use `:local()` explicitly for class definitions that should remain scoped to the current module; most CSS Module bundlers default to local scoping
- **Sparingly Global** — Use `:global()` sparingly and only for third-party framework classes or intentional global selectors (e.g., `.carousel-control-next` from Bootstrap)
- **Document Global Usage** — Document why a selector is marked as `:global()` with a comment; this clarifies the exception and helps maintainers understand the intent
- **Separate Global/Local** — Avoid mixing `:global()` and `:local()` in the same rule; keep global and local styles in separate rules for clarity
- **No Blanket Global** — Never use `:global` as a blanket wrapper for entire component styles; it negates the benefits of CSS Modules and can cause naming conflicts