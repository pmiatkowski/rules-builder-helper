## Accessibility & Semantic Queries

- **Test with `getByRole` whenever possible** — Use role-based queries as primary method since roles represent semantic meaning accessible to screen readers
- **Provide accessible names for interactive elements** — Ensure buttons, inputs, and links have accessible names via text content, `aria-label`, or associated `<label>` elements
- **Verify ARIA attributes match semantics** — Test that `aria-label`, `aria-labelledby`, and `aria-describedby` properly describe element purpose for assistive technologies
- **Use semantic HTML elements** — Write components with proper HTML semantics (`<button>`, `<label>`, `<input>`) instead of generic divs; this makes `getByRole` queries work naturally
- **Test for expected accessibility failures** — Verify that disabled elements are truly disabled and that required fields are properly marked for accessibility