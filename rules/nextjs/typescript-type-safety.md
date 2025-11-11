## TypeScript & Type Safety

- **TypeScript for Production** — Use TypeScript for all production code to catch errors at compile time and improve IDE autocompletion and developer experience
- **Type Definitions** — Define TypeScript types and interfaces for props, API responses, and database models; avoid using `any` type
- **Type-Safe Configuration** — Use `NextConfig` type from `next` package in `next.config.ts` for type-safe configuration with autocomplete
- **API Route Typing** — Type API route handlers with `NextApiRequest` and `NextApiResponse` from `next` module; define response data type as generic parameter
- **Type-Only Files** — Export types and interfaces from dedicated `.ts` files (not `.tsx`) that only contain types; co-locate types near their usage
- **React Type Utilities** — Use utility types like `React.ReactNode`, `React.FC`, `React.PropsWithChildren` for common React type patterns
- **Explicit Prop Typing** — Strictly type component props with explicit interfaces; avoid spreading `HTMLAttributes` unless intentional