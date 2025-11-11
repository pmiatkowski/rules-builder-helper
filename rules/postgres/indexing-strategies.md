# Indexing Strategies

## Index Types and Selection
- **Rule** — B-tree indexes: Default index type for equality and range queries; use for most columns
- **Rule** — GiST indexes: Required for nearest neighbor (KNN) queries; do not use B-tree for KNN
- **Rule** — GIN indexes: Use for full-text search, JSONB documents, and array columns
- **Rule** — BRIN indexes: Use for very large sequential data (time-series); efficient for range queries
- **Rule** — Hash indexes: Rarely used; only for equality comparisons, not range queries

## Index Naming
- **Rule** — Use format `idx_table_column` or `idx_table_column1_column2` for composite indexes
- **Rule** — Use `uidx_` prefix for unique indexes
- **Rule** — Use `partial_idx_table_column_condition` for partial indexes

## Indexing Best Practices
- **Rule** — Index columns used in `WHERE` clauses to speed up data retrieval
- **Rule** — Index columns used in `JOIN` conditions for faster table joins
- **Rule** — Index columns used in `ORDER BY` to optimize sorting operations
- **Rule** — Create composite indexes for multi-column `WHERE` conditions or joins
- **Rule** — Put higher cardinality columns first in composite indexes
- **Rule** — Use partial indexes on large tables where only a small subset of rows is frequently queried
- **Rule** — Avoid indexing low-cardinality columns (e.g., boolean fields with only 2 distinct values)
- **Rule** — Use functional indexes for queries that use expressions (e.g., `LOWER(email)` for case-insensitive search)
- **Rule** — Consider multi-column indexes for queries involving multiple columns

## Index Maintenance
- **Rule** — Regularly analyze indexes using `ANALYZE` to update query planner statistics
- **Rule** — Monitor index usage with `pg_stat_user_indexes` to identify unused or ineffective indexes
- **Rule** — Remove duplicate indexes that serve the same purpose
- **Rule** — Reindex tables periodically to prevent index bloat: `REINDEX TABLE table_name;`
- **Rule** — Use `EXPLAIN` and `EXPLAIN ANALYZE` to verify indexes are being used in query plans

## Foreign Key Indexes
- **Rule** — Always create indexes on foreign key columns to speed up joins and cascading deletes
- **Rule** — Indexes on foreign keys are critical for referential integrity operations