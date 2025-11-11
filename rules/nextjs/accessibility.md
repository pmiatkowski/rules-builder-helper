## Accessibility

- **Semantic HTML** — Use semantic HTML elements (`<button>`, `<nav>`, `<main>`, `<section>`) to improve assistive technology support
- **ARIA Attributes** — Add `aria` attributes where necessary: `aria-label`, `aria-describedby`, `aria-live`, `role` for custom components
- **Accessibility Testing** — Test accessibility with tools like Axe DevTools, Wave, or Lighthouse accessibility audits
- **Color Contrast** — Ensure color contrast ratios meet WCAG standards (minimum 4.5:1 for normal text); verify with contrast checkers
- **Keyboard Navigation** — Implement keyboard navigation support; ensure all interactive elements are reachable and operable via keyboard
- **Image Alt Text** — Use `alt` text for images; describe image content for screen reader users; decorative images use empty `alt=""`
- **Focus Indicators** — Use focus visible styling for keyboard navigation; implement visible focus indicators for interactive elements