# Common Pitfalls & Best Practices

## Anti-Patterns to Avoid
- **Direct database access from UI** — Direct database access from UI components creates tight coupling and testing difficulties; use a service layer instead
- **Hardcoding credentials** — Always use environment variables for sensitive data
- **Overusing Supabase Functions/Policies** — Keep business logic in application code to avoid vendor lock-in
- **Manual schema management** — Use CLI-based migrations for version control and consistency
- **Disabling RLS for convenience** — Always enable RLS on exposed tables; use proper policies instead
- **N+1 queries** — Use nested relations in select queries to fetch related data efficiently
- **Circular RLS policies** — Avoid recursive policy references; test thoroughly before deployment
- **Ignoring database constraints** — Let the database enforce data integrity; don't rely on application-level validation alone
- **Storing secrets in codebase** — Use environment variables and Supabase Secrets for sensitive data
- **Forgetting to unsubscribe** — Always clean up subscriptions to prevent memory leaks

## Best Practices to Implement
- **Start with normalized schema** — Always start with normalized schema; optimize only when necessary
- **Use version control for schema changes** — Use version control for all database schema changes
- **Implement comprehensive error handling** — Implement comprehensive error handling at every layer
- **Write tests for critical paths** — Write tests for critical paths and RLS policies
- **Monitor performance continuously** — Monitor performance continuously; don't optimize blindly
- **Audit security regularly** — Regularly audit security configurations and access policies
- **Document complex decisions** — Document complex queries, policies, and architecture decisions
- **Perform load testing** — Perform load testing before production deployment