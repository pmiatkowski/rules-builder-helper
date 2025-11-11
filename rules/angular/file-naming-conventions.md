## File and Naming Conventions

- **Use kebab-case for all file names** - Use lowercase with hyphens (e.g., `user-profile.component.ts`, `auth.service.ts`) to ensure consistency across different operating systems and file systems
- **Match class names to file names without type suffixes** - In Angular v20+, use `User` instead of `UserComponent` for the class name in `user.component.ts` to follow modernized style guide
- **Use featureName.type.ts naming pattern** - Apply descriptive suffixes like `user-profile.component.ts`, `data.service.ts`, `app.pipe.ts` to clearly indicate type and purpose
- **Apply one empty line between import groups** - Separate third-party imports from application imports, and third-party modules from custom modules for better readability
- **Use semantic suffixes for API layer services** - Name services like `UserApi`, `UserClient`, or `UserGateway` instead of `UserService` to communicate purpose
- **Use Store suffix for state management services** - Name services like `UserStore`, `UserPageStore` to distinguish them from other service types
- **Use Page suffix for page components** - Name components like `UserProfilePage`, `UserFormPage` to indicate they are routed components occupying most of the viewport