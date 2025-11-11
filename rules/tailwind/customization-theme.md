## Customization & Design Tokens

- **Extend Default Theme** — Use `theme.extend` in `tailwind.config.js` to add custom design tokens while preserving Tailwind's defaults. Never completely override the theme without a documented reason.

- **Semantic Color Naming** — Define colors semantically (e.g., `primary`, `secondary`, `error`) rather than using raw color names. Map these to Tailwind's configuration keys: `textColor`, `backgroundColor`, `borderColor`, to avoid repetitive prefixing.

- **Design System Consistency** — Implement a design system with consistent spacing, sizing, typography scales, and color palettes in your Tailwind config. This prevents magic numbers and ensures visual coherence across all components.

- **CSS Variables for Dynamic Theming** — Use CSS variables with inline styles to inject dynamic values (especially for light/dark mode or user preferences). Example: `<div style="--color: #ff0000" class="bg-[var(--color)]">`.

- **Use theme() Function** — Reference design tokens in custom CSS using Tailwind's `theme()` function to maintain consistency. This enables arbitrary values to pull from your configured design system rather than hardcoding values.