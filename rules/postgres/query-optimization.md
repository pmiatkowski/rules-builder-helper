# Query Optimization

## Writing Efficient Queries
- **Rule** — Use `SELECT` specific columns needed, not `SELECT *`, to reduce data transfer and memory usage
- **Rule** — Use `JOIN` instead of subqueries where possible; joins are typically more efficient
- **Rule** — Use `INNER JOIN` when both tables must have matching rows; avoid unnecessary `LEFT JOIN`
- **Rule** — Use `WHERE` clauses to filter data early, reducing rows processed by subsequent operations
- **Rule** — Use `LIMIT` clause when you only need a subset of results to reduce data processing
- **Rule** — Avoid `DISTINCT` unless necessary; it adds computational overhead
- **Rule** — Use `UNION` instead of `OR` conditions when appropriate for better query optimization

## Subquery Optimization
- **Rule** — Rewrite correlated subqueries as `JOIN` operations when possible
- **Rule** — Use `IN` subqueries only when the subquery returns a small result set; use `JOIN` for larger sets
- **Rule** — Use `EXISTS` instead of `IN` for checking existence without retrieving values
- **Rule** — Avoid nested subqueries; flatten queries using CTEs or joins instead

## Common Table Expressions (CTEs)
- **Rule** — Use WITH clauses (CTEs) to break complex queries into readable, logical parts
- **Rule** — CTEs improve query readability and can help query planner optimize execution
- **Rule** — Use `RECURSIVE` CTEs for hierarchical data queries (e.g., organizational structures)
- **Rule** — Materialize CTEs that are used multiple times in the same query to avoid recalculation

## Aggregation and Grouping
- **Rule** — Use aggregate functions (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) to compute results efficiently
- **Rule** — Always include all non-aggregated columns in `GROUP BY` clause
- **Rule** — Use `HAVING` clause to filter aggregated results instead of `WHERE` (which filters raw rows)
- **Rule** — Index columns used in `GROUP BY` to optimize grouping operations
- **Rule** — Consider materialized views for frequently used aggregations over large datasets

## Query Analysis and Explain Plans
- **Rule** — Use `EXPLAIN` to understand query execution plan without running the query
- **Rule** — Use `EXPLAIN ANALYZE` to get actual execution timing and row counts (runs the query)
- **Rule** — Look for sequential scans on large tables—these indicate missing indexes or poor query design
- **Rule** — Look for high planning time or execution time—indicates optimization opportunities
- **Rule** — Monitor metrics: Seq Scan Count, Cost Estimate, Actual Rows, Buffer Hits

## Pagination
- **Rule** — Use `OFFSET` and `LIMIT` for pagination but avoid large offsets (performance degrades)
- **Rule** — For large offsets, use keyset pagination with `WHERE id > last_id LIMIT n`
- **Rule** — Always include `ORDER BY` with pagination to ensure consistent result ordering

## Connection and Transaction Management
- **Rule** — Avoid holding transactions open unnecessarily; keep transaction scope as small as possible
- **Rule** — Use connection pooling (PgBouncer, Pgpool-II) to manage concurrent connections efficiently
- **Rule** — Set appropriate `idle_in_transaction_session_timeout` to prevent idle transactions from blocking resources
- **Rule** — Use read-only transactions for reporting queries when possible for better performance