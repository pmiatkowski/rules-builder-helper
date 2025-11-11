## File Organization & Naming

- **File Extensions** — Use `.module.css`, `.module.scss`, `.module.sass`, `.module.less`, or `.module.styl` file extensions to enable CSS Modules; non-module extensions are treated as global styles and bypass scoping
- **Co-location** — Place CSS Module files adjacent to their corresponding component files in a co-located directory structure for clear organization and easy discoverability
- **Consistent Naming** — Name component style files consistently with their component name (e.g., `Button.module.css` for `Button.jsx` or `Button.tsx`)
- **Global Style Separation** — Separate global styles (resets, typography, utilities) into dedicated files outside component directories; do not mix global and scoped styles in the same module
- **Third-party Styles** — Avoid using CSS Module files for third-party library styles; import external libraries using standard `<link>` tags or global stylesheet imports