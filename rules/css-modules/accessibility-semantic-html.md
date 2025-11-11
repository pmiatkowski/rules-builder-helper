## Accessibility & Semantic HTML

- **Semantic Elements** — Always use semantic HTML elements (`<button>`, `<nav>`, `<main>`) and apply CSS Modules to them; never style non-semantic elements as alternatives
- **Screen Reader Awareness** — Do not use `display: none` or `visibility: hidden` to hide content from screen readers; use the `hidden` attribute if truly hiding is required
- **Color Contrast** — Ensure color and styling do not convey meaning alone; use sufficient contrast ratios (WCAG AA: 4.5:1 for text) in CSS Module styles
- **Keyboard Navigation** — Support keyboard navigation by styling `:focus` states distinctly; never remove focus outlines without providing an equivalent alternative
- **Enhance Semantics** — Use CSS to enhance HTML semantics, not replace it; CSS Modules should layer onto semantic HTML, not substitute for it