# Connection Management

## Connection Pooling
- **Rule** — Use connection pooling tools (PgBouncer, Pgpool-II) to manage database connections
- **Rule** — Connection pooling reuses existing connections instead of creating new ones
- **Rule** — Reduces connection overhead and improves application performance under load
- **Rule** — Configure pool size based on expected concurrent users and server capacity
- **Rule** — Set minimum and maximum pool size; typical: min=10, max=50-100

## Pooling Modes
- **Rule** — Session Pooling: One connection per client until timeout; maintains session state
- **Rule** — Transaction Pooling: Connection returned after transaction completes; lower overhead
- **Rule** — Statement Pooling: Connection returned after each statement; most efficient but limited

## Connection Configuration
- **Rule** — Set `idle_in_transaction_session_timeout` to close idle transactions
- **Rule** — Set `statement_timeout` to prevent runaway queries from blocking resources
- **Rule** — Set `idle_session_timeout` to close idle connections automatically
- **Rule** — Configure `max_connections` based on expected concurrent users

## Monitoring Connections
- **Rule** — Query `pg_stat_activity` to see active connections and long-running queries
- **Rule** — Monitor connection pool usage and utilization metrics
- **Rule** — Alert on pool saturation to prevent connection exhaustion