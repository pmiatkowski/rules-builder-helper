## Documentation & Testing

- **JSDoc Comments** — Add JSDoc comments above class definitions explaining their purpose; include information about responsive behavior or state variations
- **Design Decisions** — Document non-obvious design decisions (e.g., why a selector uses `:global()` or uses composition from another file)
- **Usage Examples** — Include usage examples in comments for complex module styles; this helps developers understand how to apply classes correctly
- **Style Guide Maintenance** — Maintain a style guide or design tokens file that documents all shared values, colors, spacing, and typography used across modules
- **Descriptive Commits** — Use descriptive commit messages when modifying CSS Modules; explain what visual change was made and why
- **Linting** — Use linters (Stylelint) to enforce consistent CSS formatting and catch common mistakes before code review
- **Lint Configuration** — Configure Stylelint rules to prevent ID selectors, excessive nesting, and other patterns that reduce modularity
- **Automated Testing** — Run automated tests to verify that CSS classes are correctly applied to expected DOM elements
- **Responsive Testing** — Test responsive behavior across breakpoints in CSS Modules; use browser DevTools to simulate different screen sizes
- **Style Validation** — Validate that styles do not leak outside component boundaries by inspecting computed styles in DevTools