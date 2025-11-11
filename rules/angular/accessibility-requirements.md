## Accessibility (A11y) Requirements

- **Use semantic HTML elements** - Prefer `<button>`, `<nav>`, `<header>`, `<form>` over styled `<div>` elements for built-in accessibility features
- **Add aria-label or aria-labelledby** - Use these attributes for interactive elements without visible text labels; use `[attr.aria-label]` for dynamic ARIA attributes
- **Bind aria-expanded and aria-pressed** - Communicate toggle button state to assistive technologies by updating these attributes dynamically
- **Implement keyboard navigation** - Ensure focusability with `tabindex="0"` for custom interactive components and respond to `Enter` and `Space` key events
- **Use aria-current for active navigation** - Apply `[attr.aria-current]="'page'"` on the currently active navigation link to help users understand their position
- **Apply ARIA roles only when necessary** - Use roles like `role="progressbar"`, `role="alert"`, `role="tablist"` for complex custom components, but prefer native HTML elements
- **Maintain logical tab order** - Ensure interactive elements are in a sensible order when navigating with keyboard; avoid positive `tabindex` values
- **Test accessibility regularly** - Use tools like axe-core, pa11y, or Google Lighthouse and run automated tests after each deployment