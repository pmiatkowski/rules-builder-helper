# Architecture & Code Organization

## Service Layer & Repository Pattern
- **Abstract database interactions** — Abstract database interactions behind a service/repository layer for testability and maintainability
- **Implement Repository Pattern** — Implement the Repository Pattern to centralize data access logic; separate from UI components
- **Use Service Layer for business logic** — Use Service Layer to encapsulate business logic; keep services stateless when possible
- **Minimize public API surface** — Export only necessary functions from services; minimize the public API surface
- **Group related operations** — Group related database operations into cohesive modules

## Component Architecture
- **Separate presentation and container components** — Separate presentation components from container components to improve reusability and testability
- **Favor small reusable components** — Favor small, reusable components over monolithic ones
- **Use RORO pattern** — Use the Receive an Object, Return an Object (RORO) pattern for function parameters
- **Use functional components with hooks** — Use functional components with hooks; avoid class components

## Directory Structure
- **Organize code by type** — Organize code into: `services/` (Supabase interactions), `components/` (UI), `pages/` (routes), `types/` (TypeScript definitions)
- **Use lowercase with hyphens** — Use lowercase with hyphens for directory names (e.g., `auth-service`)
- **Keep migrations organized** — Keep migration files in `supabase/migrations/` with timestamps and descriptive names
- **Store schema definitions** — Store schema definitions in `supabase/schemas/` if using declarative schema management