## Composition & Reusability

- **Style Composition** — Use the `composes` keyword to combine styles from other module files, enabling style reuse without duplication
- **Shared Patterns** — Define reusable style patterns (flexbox layouts, typography, spacing utilities) in a centralized `common.module.css` or `shared.module.css` file
- **Multiple File Composition** — Compose styles from multiple files when needed; the `composes` keyword supports importing from external CSS Module files
- **Document Composition** — Document composition usage with comments explaining why a style is being composed from another module
- **Focused Compositions** — Keep composed styles focused and single-purpose; avoid creating overly complex style hierarchies through excessive composition