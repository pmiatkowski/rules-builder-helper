# Client Initialization & Configuration

## Environment Variable Configuration
- **Store credentials securely** — Store Supabase URL and API keys in environment variables (never hardcode credentials)
- **Use frontend variables** — Use `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` for frontend in framework-agnostic contexts
- **Protect service role key** — Keep the service role key strictly on the server-side and never expose it to the frontend

## Client Instance Management
- **Create singleton instance** — Create a singleton Supabase client instance to avoid redundant connections and maintain consistent configuration
- **Configure auth options** — Configure auth options: set `autoRefreshToken: true`, `persistSession: true`, and `detectSessionInUrl: true` for session management
- **Enable TypeScript types** — Pass the `Database` type as a generic parameter to `createClient<Database>()` for full TypeScript type safety
- **Persist sessions** — Use `persistSession: true` to store sessions in browser storage, improving UX across page reloads