## Form Handling

- **Use controlled components for forms** — Manage form data in state; provides immediate validation feedback and consistent behavior across input types
- **Implement unified form state object** — Store all form fields in single state object rather than multiple useState calls; reduces boilerplate and improves maintainability
- **Create reusable FormField component** — Standardize label, input, error message structure in wrapper component to enforce consistency
- **Validate on blur, not on keystroke** — Use onBlur validation to avoid excessive validation cycles and keep UI clean; apply onSubmit for final validation
- **Use schema-based validation** — Leverage libraries like Zod or Yup for declarative schema validation; express conditionals in schema rather than JSX
- **Implement auto-save with debounce** — Combine useWatch and setTimeout to auto-save form changes; prevents excessive API calls from frequent updates
- **Keep form state local to form** — Don't lift form state unnecessarily; manage form data within form component until submission
- **Use native HTML5 attributes** — Leverage required, pattern, minLength, type attributes; combine with FormData API for progressive enhancement
- **Display clear, actionable error messages** — Show specific error details not just "Invalid input"; position errors near relevant fields with aria-describedby
- **Make forms accessible by default** — Use semantic HTML, associate labels with inputs, provide aria-labels for hidden elements, ensure keyboard navigation