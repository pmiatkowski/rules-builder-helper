# Database Design & Migrations

## Schema Design
- **Start with normalized schema** — Start with normalized schema; denormalize only when performance testing reveals bottlenecks
- **Use snake_case convention** — Use descriptive table and column names following snake_case convention
- **Define primary keys** — Define primary keys on all tables; use `bigint` or `uuid` depending on distribution requirements
- **Add constraints** — Add appropriate NOT NULL, UNIQUE, and FOREIGN KEY constraints at the column level
- **Use CHECK constraints** — Use CHECK constraints to enforce domain-specific validation rules
- **Create strategic indexes** — Create indexes on frequently queried columns (WHERE, ORDER BY, JOIN conditions)

## Migrations
- **Use CLI for schema changes** — Use the Supabase CLI for all database schema changes; treat migrations as version-controlled source code
- **Use descriptive migration names** — Create migrations with descriptive names: `timestamp_descriptive_name.sql` (e.g., `20241106_add_user_profiles_table.sql`)
- **Test migrations locally** — Test migrations locally before applying to staging or production: `supabase db reset --local`
- **Avoid destructive changes** — Avoid destructive changes (DROP, DELETE) in migrations; use migration reversions for rollback
- **Implement zero-downtime migrations** — Implement zero-downtime migrations by adding columns before modifying/removing them and using views
- **Document complex migrations** — Document complex migrations and include both up and down migration logic
- **Apply migrations sequentially** — Apply migrations sequentially across environments: local → staging → production

## Data Types & Constraints
- **Use UUID for user IDs** — Use `uuid` for user IDs and cross-table references; ensures global uniqueness and security
- **Use timestamptz for datetimes** — Use `timestamp with time zone` (or `timestamptz`) for all datetime fields to avoid timezone confusion
- **Use boolean for flags** — Use `boolean` for binary flags; avoid magic numbers
- **Use jsonb for semi-structured data** — Use `jsonb` for semi-structured data; add GIN indexes for efficient querying
- **Use enum types for fixed values** — Use `enum` types for fixed-set values (status, roles, etc.) instead of text columns
- **Use generated columns** — Use `generated columns` for computed fields to reduce application-level calculations