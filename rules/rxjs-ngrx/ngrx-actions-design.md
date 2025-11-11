## NGRX Actions Design & Hygiene

### Action Philosophy

- **Model actions as events, not commands** - Action names describe what happened (e.g., `[User Profile Page] Load Clicked`), not what to do (e.g., `LoadUsers`)
- **Include the source context in action names** - Use format `[Source/Page] Event` (e.g., `[Dashboard] Data Refreshed`) to trace action origins in Redux DevTools
- **Create distinct actions for each unique source** - Don't reuse generic `LoadData` from multiple components; dispatch `[Component A] Load` and `[Component B] Load` separately
- **Avoid generic action naming** - Specific names prevent accidental action reuse and make effects relationships discoverable and maintainable
- **Name success/failure actions descriptively** - Use `Success` and `Failure` suffixes with context (e.g., `[Auth] Login Successful`, `[Auth] Login Failed`)
- **Never reuse actions across features** - Each feature module owns its action namespace; prevents tight coupling and enables independent feature development

### Action Structure

- **Use strongly typed payloads** - Define explicit interfaces for action payloads; avoid any-typed data to enable compile-time safety
- **Keep action payloads minimal** - Include only data required to trigger the effect or reducer logic; pass IDs not entire objects when fetching data
- **Make action creators functions** - Use typed functions (e.g., `loadUsers = createAction('[Users] Load')`) instead of classes for cleaner syntax and better typing
- **Co-locate actions with selectors and reducer** - Group related actions, reducer logic, and selectors in a single feature store file or folder for easier discovery