## Server Actions

- **Server Directive** — Define server actions with `'use server'` directive at the top of file or at the function level; server actions allow direct server-side function calls from client components
- **Async Requirement** — Server actions must be asynchronous functions; they return serializable data (JSON) and cannot return React components
- **Authorization Verification** — Verify user authorization manually inside every server action before executing sensitive operations; check session or user role explicitly
- **Structured Error Handling** — Return structured error objects from server actions instead of throwing errors for predictable error cases; use `throw` for exceptional conditions
- **No Sensitive Exposure** — Never expose sensitive information (API keys, credentials) in server action response; validate and sanitize all inputs
- **Action State Hook** — Use `useActionState` hook in client components to handle server action execution, loading states, and expected errors without try-catch blocks
- **Session Data Retrieval** — Retrieve session data using `getSession()` or equivalent at the start of server action; do not assume session exists without verification
- **Authentication Tokens** — Pass authentication tokens from client to server action by storing them in HTTP-only cookies (preferred) or as part of session management
- **Event Handler Calls** — Call server actions from form submissions with `action` prop or from event handlers; avoid calling them directly during render
- **Cache Revalidation** — Revalidate cache after server action modifies data: use `revalidatePath()` or `revalidateTag()` to ensure fresh data on subsequent requests