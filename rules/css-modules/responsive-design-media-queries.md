## Responsive Design & Media Queries

- **Co-located Media Queries** — Include media queries directly within CSS Module files to keep responsive styles co-located with their base styles
- **Consistent Breakpoints** — Use consistent breakpoint values across all modules; define breakpoints as CSS custom properties or shared variables to ensure consistency
- **Target Class Selectors** — Apply media queries to class selectors, not to component elements; CSS only affects native DOM elements, not React components
- **Thorough Testing** — Test media queries thoroughly in CSS Modules because style application depends on proper HTML element structure and class binding
- **Avoid Root-level Queries** — Avoid media queries at the root level of a module without an associated class selector; ensure the selector targets a specific DOM element