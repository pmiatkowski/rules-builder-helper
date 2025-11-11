## Dark Mode

- **Dark Variant Application** — Use `dark:` prefix for dark mode styles. Example: `bg-white dark:bg-black` switches backgrounds based on theme. Dark variants are only generated for color-related properties by default.

- **Color-Only Dark Mode Coverage** — Remember that `dark:` applies only to text color, background color, border color, gradients, and placeholder color. Other properties require custom CSS or CSS variables.

- **Semantic Dark Mode with CSS Variables** — Implement dark mode using CSS variables and custom theme classes for broader property coverage. Define `.theme-light` and `.theme-dark` classes containing variable declarations for colors, spacing, and other theme-dependent properties.

- **Dark Mode Detection** — Use Tailwind's built-in dark mode strategy (`media` by default, or `class`-based for manual toggling). Configure `darkMode` in `tailwind.config.js` and toggle the dark class on the `<html>` element for class-based switching.