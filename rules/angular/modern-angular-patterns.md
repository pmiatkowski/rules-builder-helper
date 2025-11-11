## Modern Angular Patterns (v17+)

- **Use standalone components and directives by default** - Reduce boilerplate and improve tree-shaking of unused code instead of using NgModules
- **Leverage functional guards** - Use `CanActivateFn`, `CanLoadFn` instead of class-based guard implementations for simpler code with less boilerplate
- **Use the inject() function instead of constructor parameters** - Use appropriately in guard functions, HTTP interceptors, and services for cleaner dependency injection
- **Use zoneless change detection** - Available in Angular v18+, reduces overhead from Zone.js for better performance
- **Adopt signals-based reactive programming** - Use signals for new components and features; migrate existing observable-based state gradually as the codebase evolves