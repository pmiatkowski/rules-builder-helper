## Variables

- **Descriptive Variable Names** — Use meaningful names that represent the purpose or value, not just the literal value (e.g., `$primary-color` instead of `$blue`).
- **Two-Tier Color System** — Define descriptive color variables first, then functional variables for semantic meaning (e.g., `$gray-1: #eee;` then `$text-color: $gray-1;`).
- **Contrast Variables** — Use naming pattern `$variable-name` and `$on-variable-name` to define colors with their contrast pairs for accessibility.
- **Grouping with Maps** — Organize related variables into Sass maps for cleaner namespacing and easier management (e.g., `$colors: (light: #ccc, dark: #333)`).
- **Use !default Flag** — Apply `!default` to variables in shared modules to allow downstream customization while maintaining defaults.
- **Prefix Variables** — Consider prefixes for global variables to avoid namespace pollution (e.g., `$-c-orange` for colors, `$-bp-md` for breakpoints).