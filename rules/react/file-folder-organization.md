## File and Folder Organization

- **Organize by feature, not by type** — Create folders for features (auth, products, checkout) containing components, hooks, services, styles related to that feature
- **Limit nesting depth** — Avoid nesting more than 2-3 levels deep; flat structure improves discoverability and reduces cognitive load
- **Keep related files together** — Store component with its styles, tests, hooks, and types in single feature folder
- **Use consistent naming** — index.ts barrel exports from folders; componentName.tsx for components; useHook.ts for hooks; service.ts for services
- **Separate pages from components** — Use pages/ folder for route components and components/ for reusable components; keeps routing logic distinct
- **Create shared utilities folder** — For truly shared helpers, constants, and types used across features; minimize shared code to reduce coupling
- **Keep styles with components** — Use CSS modules or styled-components next to components; avoids orphaned stylesheets and maintains locality