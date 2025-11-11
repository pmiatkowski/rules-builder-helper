## Conditional Rendering

- **Use ternary operators for simple binary conditions** — For "if condition then X else Y" patterns; keeps logic concise and readable
- **Use logical && for single conditional** — Render only if true; useful for optional UI elements (alerts, badges); avoid chaining multiple && operations
- **Use switch statements for multiple conditions** — When one variable determines many possible outcomes; more readable than nested ternaries
- **Extract complex conditions to variables** — Define condition boolean before return statement; improves readability and debuggability
- **Create separate components for branches** — For complex conditional rendering, split into components; each handles one branch, improving maintainability
- **Use element variables for jsx blocks** — Assign JSX elements to variables conditionally; useful for multiple-line conditional blocks
- **Avoid deeply nested ternaries** — Chain becomes unreadable; refactor to switch statement or extract function
- **Handle null/undefined explicitly** — Don't rely on falsy values for conditionals; explicitly check for null/undefined when needed