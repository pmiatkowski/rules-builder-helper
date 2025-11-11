# Performance Tuning Checklist

- **Rule** — Identify slow queries using `pg_stat_statements` or slow query logs
- **Rule** — Analyze query plans using `EXPLAIN ANALYZE`
- **Rule** — Create indexes on filtered and joined columns
- **Rule** — Ensure column order in composite indexes has higher cardinality first
- **Rule** — Vacuum and analyze tables regularly to maintain statistics
- **Rule** — Set appropriate `work_mem` and `shared_buffers` parameters
- **Rule** — Enable `auto_explain` extension for automatic query plan logging
- **Rule** — Monitor cache hit ratio; aim for >99%
- **Rule** — Check for missing foreign key indexes
- **Rule** — Remove duplicate or unused indexes
- **Rule** — Monitor table and index bloat; vacuum as needed
- **Rule** — Test query performance improvement after optimization
- **Rule** — Document performance changes and optimization decisions