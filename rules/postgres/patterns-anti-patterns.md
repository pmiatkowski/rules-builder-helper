# Common Patterns and Anti-Patterns

## Recommended Patterns
- **Rule** — Surrogate Keys: Use auto-incrementing or UUID primary keys rather than natural keys
- **Rule** — Audit Trail: Include `created_at`, `updated_at`, `created_by_id`, `updated_by_id` columns
- **Rule** — Soft Deletes: Use `deleted_at` timestamp instead of hard deletion for data recovery
- **Rule** — Type Safety: Use `ENUM` types for fixed sets of values instead of strings
- **Rule** — Denormalization: In data warehouse scenarios, denormalize for query performance and readability
- **Rule** — Partitioning: Use table partitioning for very large tables (>1GB) to improve performance

## Anti-Patterns to Avoid
- **Rule** — God Tables: Avoid large monolithic tables; decompose into focused entities
- **Rule** — Lack of Constraints: Don't skip constraints; they protect data integrity
- **Rule** — Missing Indexes: Don't rely on sequential scans; index appropriately
- **Rule** — Large Transactions: Avoid holding locks for extended periods; keep transactions small
- **Rule** — SELECT *: Always specify needed columns; reduces data transfer and improves performance
- **Rule** — Inefficient Joins: Avoid joining on non-indexed columns or multiple tables unnecessarily
- **Rule** — String Timestamps: Never store date/time as strings; use DATE/TIMESTAMP types
- **Rule** — Absence of Backups: Lack of backup strategy is critical infrastructure failure
- **Rule** — No Monitoring: Deploying without monitoring prevents early problem detection
- **Rule** — Over-Indexing: Too many indexes slow down writes; index only necessary columns