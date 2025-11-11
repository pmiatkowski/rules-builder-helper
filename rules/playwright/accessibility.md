## Accessibility and User-Centric Testing

- **Focus on User Interactions** — Write tests that simulate real user behavior (clicking, typing, scrolling) rather than implementation details.
- **Use Accessibility-First Locators** — Use `getByRole()` as primary locator strategy; this ensures testing from accessibility perspective and benefits all users.
- **Encourage Semantic HTML** — Encourage application developers to use semantic HTML and proper ARIA attributes for better testability and accessibility.
- **Test Real User Flows** — Focus tests on critical business workflows and frequently used features rather than exhaustive feature coverage.
- **Avoid Testing Framework Details** — Don't test internal implementation (state, Redux store, props); focus on user-visible outcomes.