## Accessibility (a11y)

- **Use semantic HTML** — Use nav, main, aside, footer, button, input, label instead of div-based alternatives; provides implicit ARIA roles
- **Implement ARIA labels and roles** — Add aria-label for icon buttons, aria-describedby for inputs with descriptions, role attributes for custom components
- **Ensure keyboard navigation** — All interactive elements must be reachable via Tab key; implement focus management for modals and dropdowns
- **Set proper heading hierarchy** — Use h1, h2, h3 in sequence; don't skip levels; each page should have single h1
- **Associate labels with inputs** — Always use label htmlFor={id} with matching input id; improves form usability for all users
- **Provide text alternatives** — Include alt text for images, aria-labels for icon-only buttons, captions for videos
- **Test with screen readers** — Use NVDA, JAWS, or VoiceOver to verify ARIA implementation; automated testing catches only 30-50% of accessibility issues
- **Meet WCAG 2.1 AA standards** — Ensure color contrast ratios, form validation messages, focus indicators, and error identification meet minimum accessibility requirements
- **Use aria-owns for portal elements** — When using React.createPortal, declare ownership with aria-owns to maintain logical structure for assistive tech