# Security & Access Control

## Row-Level Security (RLS)
- **Enable RLS on all tables** — Enable RLS on all tables in exposed schemas (public by default) to enforce fine-grained access control
- **Define precise policies** — Define precise RLS policies for each table; avoid overly permissive access rules
- **Test policies thoroughly** — Test RLS policies thoroughly before deployment to prevent unauthorized data access
- **Use proper roles** — Use the `anon` role for public access and the `authenticated` role for logged-in users
- **Implement recursive policies carefully** — Implement recursive RLS policies carefully to avoid circular policy references causing failures
- **Check both policy clauses** — Check both the `USING` clause (for read/delete) and `WITH CHECK` clause (for insert/update) in policies
- **Reference user ID** — Use `auth.uid()` to reference the current authenticated user's ID in policy conditions

## API Key Management
- **Regenerate compromised keys** — Regenerate API keys immediately if compromised; use Supabase dashboard to rotate keys
- **Implement rate limiting** — Implement API rate limiting with middleware or edge functions to prevent abuse
- **Restrict key usage** — Restrict API key usage by specifying allowed hostnames and referrers in the dashboard
- **Never expose keys** — Never log or expose API keys in error messages or client-side code

## Authentication
- **Enforce strong passwords** — Enforce strong password policies: require minimum length and complexity standards
- **Enable email verification** — Enable email verification to prevent fake account registrations
- **Implement MFA** — Implement multi-factor authentication (MFA) for sensitive operations and high-security contexts
- **Limit authentication attempts** — Limit authentication attempts to prevent brute-force attacks using rate limiting
- **Use JWT tokens** — Use JWT tokens for stateless authentication; validate token expiry and signature

## Storage Security
- **Set appropriate bucket levels** — Set appropriate bucket access levels: choose between `private`, `authenticated`, or `public` based on use case
- **Apply RLS to storage** — Apply RLS policies to the `storage.objects` table to control read/write/delete operations
- **Use signed URLs** — Use signed URLs with expiration times for temporary file access instead of permanent public links
- **Restrict file uploads** — Restrict allowed file types and sizes to prevent malicious uploads
- **Store sensitive files privately** — Store sensitive files in private buckets and enforce authentication checks