## Accessibility

- **Color Contrast Compliance** — Ensure sufficient color contrast between text and background colors (minimum WCAG AA standards). Use tools like WebAIM contrast checker and consider extending theme with accessibility-first colors.

- **Focus Indicators** — Always provide clear focus indicators for keyboard navigation. Never use `focus:outline-none` without replacing it with alternative indicators like `focus:ring`. Example: `focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`.

- **ARIA Attributes Support** — Combine Tailwind styling with ARIA attributes for semantic meaning. Use `role`, `aria-label`, `aria-describedby`, `aria-expanded`, `aria-checked` to communicate state and purpose to assistive technologies.

- **Semantic HTML with Tailwind** — Preserve semantic HTML structure (use `<button>`, `<nav>`, `<main>`) alongside Tailwind utility classes. Never replace semantic HTML with generic `<div>` elements styled to look like buttons or navigation.

- **Touch Target Sizing** — Ensure interactive elements have sufficient touch target size (minimum 44x44px or 44x44dp). Use spacing utilities to maintain appropriate padding around buttons, links, and form controls for both mouse and touch interaction.