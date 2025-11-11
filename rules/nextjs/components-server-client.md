## Components: Server vs. Client

- **Default Server Components** — All components are **React Server Components (RSC)** by default in App Router; they render exclusively on the server and are never hydrated
- **Client Directive** — Add `'use client'` directive at the top of files to convert server components into client components; client components can use React hooks and browser APIs
- **Server Component Limitations** — Server components cannot use hooks (`useState`, `useEffect`, `useContext`), browser APIs (`localStorage`, `window`), or interactive features; they excel at data fetching and accessing backend resources
- **Child Prop Pattern** — Passing a server component as a **child prop** to a client component keeps the server component as RSC and does not convert it to a client component; importing a server component directly into a `'use client'` file converts it to client-side rendering
- **Leaf Node Client Components** — Move client components to leaf nodes of the component tree whenever possible to minimize client-side JavaScript and preserve server-side rendering benefits where feasible
- **Data Flow Pattern** — Fetch data in server components, then pass fetched data as props to client components that handle interactivity; this pattern maximizes server benefits while maintaining interactivity
- **Server-Only Functions** — Use server-only functions (available only in server components) like `headers()`, `cookies()`, and database access; attempting to call them from client components results in error
- **Server-Only Imports** — Import server-only code using `import 'server-only'` at the top of server-only utility files to ensure they are never accidentally imported in client components
- **Client Bundle Optimization** — Avoid large dependencies in client components; tree-shake unused code by limiting client component bundle size and lazy-loading when appropriate