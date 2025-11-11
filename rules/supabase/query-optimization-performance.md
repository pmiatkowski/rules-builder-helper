# Query Optimization & Performance

## Indexing
- **Index query-critical columns** — Index columns used in WHERE clauses, ORDER BY, and JOIN conditions
- **Use appropriate index types** — Use B-tree indexes for general-purpose indexing; consider specialized types (GIN for jsonb, BRIN for time-series)
- **Analyze query plans** — Analyze query plans using the `EXPLAIN` command to identify Sequential Scans or high-cost operations
- **Create partial indexes** — Create partial indexes to reduce index size: index only operationally relevant rows (e.g., active records)
- **Use multi-column indexes** — Use multi-column indexes when multiple columns are frequently queried together
- **Monitor index performance** — Monitor index performance; remove indexes that don't reduce query cost
- **Use BRIN for time-series** — Use BRIN indexes for large, infrequently-updated tables with naturally ordered data (e.g., created_at on orders)

## Query Patterns
- **Avoid N+1 queries** — Avoid N+1 query problems by using select with nested relations: `select *, related_table(*) from table`
- **Filter at database level** — Use filters in queries to reduce dataset size; push filtering to the database, not the application
- **Implement pagination** — Implement pagination for large datasets; avoid fetching all records at once
- **Prefer cursor pagination** — Use `limit` and `offset` for pagination, but prefer cursor-based pagination for better performance
- **Select specific columns** — Select only necessary columns instead of using `select *` to reduce data transfer
- **Use connection pooling** — Use connection pooling with Supavisor (configured automatically) to handle concurrent requests efficiently

## Caching Strategies
- **Implement client-side caching** — Implement client-side caching for frequently accessed, relatively static data
- **Use server-side caching** — Use server-side caching (Redis, Memcached) for expensive queries in high-traffic scenarios
- **Cache paginated results** — Cache paginated results to avoid re-fetching the same data
- **Set appropriate expiration** — Set appropriate cache expiration: combine time-based (TTL) and event-based invalidation
- **Monitor cache hit ratio** — Monitor cache hit ratio; adjust caching strategy if hit rate is below target threshold
- **Encrypt sensitive cached data** — Encrypt sensitive data in caches, especially client-side caches