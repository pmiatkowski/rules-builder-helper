## Preprocessors & Variables

- **CSS Custom Properties** — Use CSS custom properties (`--color-primary`, `--spacing-md`) for values that need consistency across components; define them in a shared variables file
- **Global Preprocessor Imports** — Import preprocessor variables and mixins globally into each module when needed; preprocessor files are compiled at build time, not scoped
- **SASS Mixins** — Use SASS/SCSS mixins for commonly repeated style patterns; mixins reduce code duplication and improve maintainability
- **Organized Preprocessor Files** — Organize SCSS mixins and variables in separate files (e.g., `_variables.scss`, `_mixins.scss`) for clarity and easy access across modules
- **Modern Import Syntax** — Use `@use` and `@forward` (SCSS) instead of deprecated `@import` for better namespace management and reduced redundancy