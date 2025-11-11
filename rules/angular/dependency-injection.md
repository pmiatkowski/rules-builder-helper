## Dependency Injection

- **Use constructor injection by default** - List dependencies as constructor parameters with type annotations to make dependencies explicit and testable
- **Use the inject() function** - Available since Angular v14, use for cleaner dependency injection, especially in service functions or for conditional injection
- **Use providedIn: 'root'** - Mark services as singletons at the root level to enable tree-shaking of unused services and simplify configuration
- **Apply hierarchical dependency injection** - Provide different instances of services at different levels (root, module, component) to enable scoping and overriding
- **Use optional dependencies sparingly** - Use `@Optional()` decorator only when a dependency is truly optional and has sensible fallback behavior
- **Prefer service injection for shared logic** - Create dedicated API services to encapsulate HTTP calls instead of directly using `HttpClient` in components