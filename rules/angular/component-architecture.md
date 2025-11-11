## Component Architecture

- **Enforce strict TypeScript mode** - Set `strict: true` in `tsconfig.json` with `noImplicitAny`, `strictNullChecks`, and `noUncheckedIndexedAccess` to catch errors at compile time
- **Limit each component to a single UI responsibility** - Break down complex components into smaller, focused sub-components for better testability and maintainability
- **Keep components under 400 lines of code** - Limit individual methods to 75 lines to improve readability, testability, and navigation
- **Use standalone components by default** - Set `standalone: true` in Angular v14+ to reduce boilerplate and improve tree-shaking by importing only required dependencies
- **Apply ChangeDetectionStrategy.OnPush** - Optimize performance by skipping unnecessary change detection cycles, potentially improving performance by 2x in large applications
- **Use semantic HTML elements** - Prefer `<button>`, `<nav>`, `<header>`, `<form>` over `<div>` elements to improve accessibility and SEO
- **Prefer small, reusable components** - Create presentational components that accept inputs and emit outputs, following composition over inheritance patterns