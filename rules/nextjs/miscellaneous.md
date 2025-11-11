## Miscellaneous

- **Type-Only Imports** — Avoid importing the entire module if only importing types; use `import type { TypeName } from 'module'` to improve tree-shaking
- **Client Navigation** — Use `next/link` for client-side navigation between pages; benefits from automatic prefetching and code splitting
- **Navigation Hooks** — Use `next/navigation` hooks (`useRouter`, `useSearchParams`, `usePathname`) only in client components for navigation and URL state
- **Server Headers** — Use `next/headers` to access request headers and cookies in server components and route handlers
- **Build Configuration** — Configure `next.config.ts` for build optimizations: enable SWC minification, configure redirects, rewrites, and headers
- **URL Transformations** — Use `redirects` and `rewrites` in `next.config.ts` for URL transformations; `redirects` change browser URL, `rewrites` are transparent
- **Avoid Deprecated Features** — Never use deprecated features: `export const runtime = "experimental-edge"` is deprecated, use `export const runtime = "edge"`
- **Documentation** — Document complex functions and components with JSDoc comments; include type information and usage examples for AI consumption