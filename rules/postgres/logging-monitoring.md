# Logging and Monitoring

## Logging Configuration
- **Rule** — Set `log_destination = 'stderr'` for logging to standard error stream
- **Rule** — Enable `logging_collector = on` to allow PostgreSQL to manage log files
- **Rule** — Configure `log_directory` to specify log file location
- **Rule** — Set `log_filename` with timestamp pattern for log file naming
- **Rule** — Configure `log_rotation_age = 1d` to rotate logs daily
- **Rule** — Configure `log_rotation_size = 10MB` to rotate logs at size threshold

## Logging Levels
- **Rule** — Set `log_min_messages = WARNING` for production (captures WARNING, ERROR, FATAL, PANIC)
- **Rule** — Set `log_min_messages = ERROR` for critical systems to reduce log volume
- **Rule** — Set `log_min_error_statement = WARNING` to log SQL statements causing errors
- **Rule** — Use `DEBUG` levels for development and troubleshooting only
- **Rule** — Levels from least to most severe: DEBUG5, DEBUG4, DEBUG3, DEBUG2, DEBUG1, INFO, NOTICE, WARNING, ERROR, FATAL, PANIC

## Statement and Query Logging
- **Rule** — Set `log_statement = 'all'` to log all SQL statements (use in development/audit only)
- **Rule** — Set `log_statement = 'mod'` to log data modification statements only
- **Rule** — Set `log_min_duration_statement = 5000` to log queries exceeding 5 seconds
- **Rule** — Use `log_duration = on` to log execution time for all statements
- **Rule** — Enable `log_connections = on` and `log_disconnections = on` to track connection lifecycle

## Performance Logging
- **Rule** — Enable `log_checkpoints = on` to track checkpoint operations
- **Rule** — Enable `log_autovacuum_min_duration = 0` to log all autovacuum operations
- **Rule** — Set `deadlock_timeout = 2s` to detect and log deadlocks
- **Rule** — Enable `log_lock_waits = on` to identify long lock waits
- **Rule** — Use `log_temp_files = 0` to log temporary file creation

## Log File Management
- **Rule** — Rotate logs regularly to prevent unlimited growth
- **Rule** — Archive old log files separately from active logs
- **Rule** — Centralize logs for analysis using tools like pgBadger, ELK stack, or cloud logging
- **Rule** — Set appropriate log retention policies based on compliance requirements
- **Rule** — Monitor log directory disk usage to prevent storage exhaustion

## Monitoring Tools
- **Rule** — Use pg_stat_statements extension to identify slow or frequently called queries
- **Rule** — Use pg_stat_user_tables to monitor table access patterns and index usage
- **Rule** — Use pgBadger to parse and analyze log files for performance insights
- **Rule** — Use Patroni or pg_auto_failover for replication and failover monitoring
- **Rule** — Use external monitoring (Prometheus, Grafana, New Relic) for comprehensive observability

## Key Metrics to Monitor
- **Rule** — Cache Hit Ratio: Query cache effectiveness; aim for >99% for performance
- **Rule** — Connection Count: Track active and idle connections; monitor pool saturation
- **Rule** — Transaction Rate: Throughput metric; compare committed vs. rolled back
- **Rule** — Lock Contention: Monitor lock waits and deadlocks; indicates concurrency issues
- **Rule** — Replication Lag: For standby systems; should be minimal (<1 second)
- **Rule** — Index Usage: Identify unused or inefficient indexes
- **Rule** — Table and Index Bloat: Track space wasted by dead tuples and deleted index entries