## Code Review & Best Practices

- **Naming Convention Review** — Verify that class names follow camelCase convention and are meaningful within the component context
- **Selector Validation** — Ensure no ID selectors, element selectors, or complex nested structures are used without clear justification
- **Global Scope Check** — Check that `:global()` usage is minimal and documented with explanatory comments
- **Media Query Placement** — Confirm that media queries are placed within appropriate class selectors targeting DOM elements
- **Composition Review** — Review composition usage to ensure styles are reused appropriately without creating circular dependencies
- **TypeScript Validation** — Validate that TypeScript types are correctly declared for new CSS Module files
- **File Size Assessment** — Check that CSS file size is reasonable for the component's complexity; flag unusually large modules

### Common Anti-Patterns to Avoid

- **Global Namespace** — Do not use global namespace selectors when local scoping is available; this defeats the purpose of CSS Modules
- **Generic Class Names** — Do not create overly generic class names (`wrapper`, `container`, `main`) that provide no context about their purpose within a component
- **Component Prop Styling** — Do not apply styles to component props directly; styles should be applied to DOM elements, not component instances
- **Mixed Styling Approaches** — Do not mix CSS Modules with inline styles extensively; maintain a consistent approach within a single component
- **Multiple Imports** — Do not import CSS Modules multiple times in the same file; import once at the top of the file and reference throughout
- **Class Name Assumptions** — Do not assume class name generation order or hash values in production; always reference classes through the imported module object