## Content Collections & Data Validation

- **Define content collections** — Use `defineCollection()` function in `src/content.config.ts` to organize and validate content collections
- **Use Zod for schema validation** — Apply Zod for schema validation in content collections; define schemas with `z.object()` to enforce consistent data structure
- **Specify required fields** — Define all required fields in the schema; use `.optional()` for fields that may be missing from content entries
- **Restrict string values** — Use `z.enum()` to restrict string values to a predefined list (e.g., valid content tags, categories, or types)
- **Preprocess data before validation** — Use `preprocess()` to transform data before validation (e.g., prepending a path alias to image fields)
- **Transform data after validation** — Use `transform()` to reshape data after validation into a more convenient format for use in templates
- **Add custom validation logic** — Use `refine()` to add custom validation logic with error messages (e.g., ensuring image dimensions meet minimum requirements)
- **Create collection relationships** — Use `reference()` function to create relationships between collections, linking entries by ID for relational data
- **Validate image paths** — Leverage the `image()` Zod helper to validate image paths and enable automatic image optimization
- **Query collections properly** — Use `getCollection()` and `getCollectionEntry()` functions from `astro:content` to query collections
- **Use glob loaders** — Use `glob()` loaders when defining collections with the Content Layer API to dynamically load content files