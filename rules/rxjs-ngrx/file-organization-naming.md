## File Organization & Naming

- **Follow feature-based folder structure** - Organize by feature not type: `features/users/store/` contains actions, reducer, effects, selectors for users
- **Use consistent file naming with suffixes** - `auth.actions.ts`, `auth.reducer.ts`, `auth.effects.ts`, `auth.selectors.ts` signal intent and enable IDE discovery
- **Create store index files** - Feature `store/index.ts` reexports actions, selectors, state for cleaner component imports
- **Separate container and presentational components** - Containers (smart) use Store/Facade; presentational (dumb) receive data via @Input, emit via @Output
- **Group related services by domain** - Place HTTP services, data access objects in feature service folders; avoid flat service directories
- **Use barrel exports strategically** - Re-export public APIs from feature root; keep internal implementation details unexposed