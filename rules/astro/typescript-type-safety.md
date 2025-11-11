## TypeScript & Type Safety

- **Use TypeScript by default** — Use TypeScript for all `.astro` component files and utility functions unless there is a specific reason not to
- **Define Props interfaces** — Create a Props interface in the frontmatter of every Astro component that accepts props to provide type safety and IDE autocompletion
- **Export reusable Props interfaces** — Export the Props interface when it may be used by other components or template files for consistency
- **Handle no-props components** — Use `type Props = Record<string, never>` for components that don't accept any props or slotted content
- **Leverage Astro type utilities** — Use TypeScript's built-in type utilities from `astro/types` such as `HTMLAttributes`, `ComponentProps`, and `Polymorphic` for advanced type patterns
- **Use static path type helpers** — Use `InferGetStaticParamsType` and `InferGetStaticPropsType` helpers to automatically infer types from `getStaticPaths()` functions
- **Enable strict mode** — Set `strict: true` in `tsconfig.json` to catch potential type errors early in development
- **Create shared type definitions** — Add a `types.ts` file in `src/` to define custom interfaces and type definitions shared across multiple components
- **Balance type inference and explicitness** — Use type inference when appropriate to reduce boilerplate, but be explicit about return types for functions that return complex objects