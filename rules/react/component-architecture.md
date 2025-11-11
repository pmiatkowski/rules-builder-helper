## Component Architecture & Structure

- **Use functional components exclusively** — Functional components with hooks are the standard; class components are deprecated for new code unless specifically required for error boundaries with custom error handling methods
- **Components should be single-responsibility** — Each component should handle one primary concern; extract complex logic into separate components for clarity and testability
- **Keep components small and focused** — Smaller components maximize React Compiler optimizations and are easier to maintain; aim for components under 200-300 lines where practical
- **Use compound component pattern for related UI** — For components that share state (dropdowns, modals, forms), implement compound components that allow flexible composition while maintaining cohesion
- **Place component logic near where it's needed** — Avoid lifting state unnecessarily; keep state as local as possible to minimize re-renders and improve modularity
- **Create reusable component wrappers** — Standardize repeated patterns (e.g., FormField, Button variants) to enforce consistency and reduce code duplication