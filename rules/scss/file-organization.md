## File Organization and Architecture

- **7-1 Architecture Pattern** — Organize SCSS into seven folders (abstracts, base, components, layout, pages, themes, vendors) plus one main file for scalable projects.
- **Abstracts Folder** — Store global variables, functions, mixins, and placeholders that do not generate CSS output.
- **Base Folder** — Include reset/normalize styles, typography, and base HTML element styling.
- **Components Folder** — Create one file per UI component (button, card, form) with all component-specific styles.
- **Layout Folder** — Define major layout sections (header, footer, grid system, navigation layouts) in separate files.
- **Pages Folder** — Add page-specific style overrides only when necessary; avoid duplicating component styles.
- **Themes Folder** — Store theme variations (light theme, dark theme, brand variations) in dedicated files.
- **Vendors Folder** — Import third-party styles (Bootstrap, Select2) and vendor-specific code separately.
- **Index Files** — Create `_index.scss` in each folder using `@forward` to expose public members for easy importing.
- **Main Entry Point** — Use `main.scss` or `style.scss` at root level to import all modules in proper order (abstracts → base → components → layout → pages → themes → vendors).
- **One Component Per File** — Keep component styles in individual files to improve maintainability and reduce cognitive load.