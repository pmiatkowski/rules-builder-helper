## Accessibility (A11Y)

- **Use semantic HTML elements** — Convey meaning and structure with semantic elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`)
- **Maintain proper heading hierarchy** — Use `<h1>` at the top, descending in order (`<h2>`, `<h3>`, etc.); avoid skipping levels
- **Ensure keyboard accessibility** — Make all interactive elements keyboard-focusable and navigable using the Tab key
- **Provide visual focus indicators** — Use clear visual focus indicators with CSS; do not remove outline styles without providing an alternative
- **Use semantic form elements** — Use semantic form elements (`<button>`, `<input>`, `<label>`) instead of custom implementations when possible
- **Associate labels with inputs** — Link form labels with inputs using the `for` attribute and matching `id` values
- **Provide accessible names** — Use `aria-label` or `aria-labelledby` to provide accessible names for icon-only buttons or complex interactive elements
- **Announce state changes** — Use `aria-expanded`, `aria-checked`, and other state attributes to announce dynamic content changes to assistive technology
- **Use live regions** — Apply `aria-live` regions to announce real-time content updates (e.g., form validation messages, notifications)
- **Implement ARIA landmarks** — Use ARIA landmarks like `role="main"`, `role="navigation"`, `role="complementary"` to define page structure for screen readers
- **Ensure color contrast** — Maintain sufficient color contrast (WCAG AA minimum 4.5:1 for normal text, 3:1 for large text) for readability
- **Support high contrast modes** — Ensure compatibility with high contrast modes and text resizing without breaking layouts
- **Test with assistive technology** — Test all interactive components with keyboard navigation and screen readers (e.g., NVDA, JAWS, VoiceOver)
- **Maintain logical focus order** — Keep focus order that matches visual order; avoid tabindex values greater than 0