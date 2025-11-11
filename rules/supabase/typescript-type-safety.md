# TypeScript & Type Safety

## Type Generation & Usage
- **Generate types from schema** — Generate TypeScript types from your database schema: `npx supabase gen types typescript --project-id "ref" > database.types.ts`
- **Regenerate after schema changes** — Regenerate types after every schema change to keep types synchronized with the database
- **Pass Database type to client** — Pass the generated `Database` type to `createClient<Database>()` for full type inference
- **Define custom JSON types** — Define custom types for JSON fields that differ from the generated schema types
- **Use interfaces for extensible types** — Use interfaces over types for generated database types and extensible domain models
- **Minimize API surface** — Export only necessary types; minimize the API surface of data models

## Type Definitions
- **Define operation-specific types** — Define row types (Row), insert types (Insert), and update types (Update) for each table operation
- **Create union types for joins** — Create union types for related tables (e.g., `TaskWithCategory`) to represent joined results
- **Use strict null checking** — Use strict null checking; handle nullable fields appropriately
- **Define discriminated unions** — Define discriminated union types for polymorphic data patterns