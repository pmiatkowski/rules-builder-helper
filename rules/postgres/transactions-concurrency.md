# Transactions and Concurrency

## ACID Compliance
- **Rule** — PostgreSQL ensures Atomicity: All operations in transaction succeed or all rollback
- **Rule** — PostgreSQL ensures Consistency: Database transitions between valid states; constraints maintained
- **Rule** — PostgreSQL ensures Isolation: Concurrent transactions don't interfere; various isolation levels available
- **Rule** — PostgreSQL ensures Durability: Committed transactions survive system failures via Write-Ahead Logging (WAL)

## Isolation Levels
- **Rule** — Read Uncommitted: Lowest isolation; PostgreSQL treats as Read Committed
- **Rule** — Read Committed: Default level; prevents dirty reads; allows non-repeatable reads
- **Rule** — Repeatable Read: Prevents dirty and non-repeatable reads; may allow phantom reads
- **Rule** — Serializable: Highest isolation; prevents all anomalies; may reduce concurrency
- **Rule** — Choose isolation level based on application consistency requirements, not maximum isolation

## Transaction Scope
- **Rule** — Keep transactions as short as possible to minimize lock contention
- **Rule** — Avoid interactive transactions where user input occurs within transaction boundaries
- **Rule** — Use explicit `BEGIN`, `COMMIT`, `ROLLBACK` for transaction control in applications
- **Rule** — Use savepoints within transactions for partial rollback: `SAVEPOINT sp_name;`
- **Rule** — Close transactions immediately after completion; do not hold open unnecessarily

## Deadlock Prevention
- **Rule** — Lock resources in consistent order across all transactions to prevent circular wait
- **Rule** — Use lower isolation levels where appropriate to reduce locking
- **Rule** — Set `deadlock_timeout` to detect deadlocks and allow automatic resolution
- **Rule** — Monitor deadlock occurrences with `deadlock_timeout` parameter and query logs
- **Rule** — Retry failed transactions with exponential backoff in applications

## Row-Level Locking
- **Rule** — PostgreSQL uses row-level locks for `UPDATE` and `DELETE` operations
- **Rule** — Use explicit locking with `SELECT ... FOR UPDATE` to lock rows for update
- **Rule** — Use `SELECT ... FOR SHARE` for shared locks when only preventing concurrent updates needed
- **Rule** — Avoid using `SELECT ... FOR UPDATE` unless truly necessary; increases lock contention
- **Rule** — Always access locked rows in same order across transactions to prevent deadlocks

## Write-Ahead Logging (WAL)
- **Rule** — WAL ensures durability by writing changes to log before applying to data files
- **Rule** — WAL is automatically enabled and essential for crash recovery
- **Rule** — Archive WAL files for Point-in-Time Recovery (PITR) capabilities
- **Rule** — Monitor WAL archiving status via `pg_stat_archiver` view