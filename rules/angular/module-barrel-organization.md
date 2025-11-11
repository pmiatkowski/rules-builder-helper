## Module and Barrel File Organization

- **Organize code into feature-based folder structures** - Group all user-related files under `/features/user/` instead of separate type-based directories to improve navigation
- **Use barrel files at feature boundaries** - Create `index.ts` files to create public APIs for feature modules, but keep barrel files at a single level per feature
- **Avoid deep barrel file nesting** - Deep nesting can cause circular import problems and make the module dependency graph difficult to understand
- **Structure imports by order of precedence** - Order imports as: Angular core/modules, RxJS modules, third-party libraries, application core modules, shared modules, feature-specific modules, environment imports, relative path imports