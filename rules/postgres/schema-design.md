# Schema Design and Structure

## Normalization
- **Rule** — Apply First Normal Form (1NF): Ensure each column contains atomic values with no repeating groups
- **Rule** — Apply Second Normal Form (2NF): Meet 1NF requirements and ensure non-primary key columns depend fully on primary key
- **Rule** — Apply Third Normal Form (3NF): Meet 2NF requirements and remove transitive dependencies
- **Rule** — Apply Boyce-Codd Normal Form (BCNF) where every determinant is a candidate key (stronger than 3NF)
- **Rule** — Balance normalization against query performance; denormalization acceptable for read-heavy reporting tables

## Constraints
- **Rule** — Always use `PRIMARY KEY` constraint to uniquely identify each row
- **Rule** — Use `FOREIGN KEY` constraints to maintain referential integrity between tables
- **Rule** — Use `UNIQUE` constraint to prevent duplicate values in columns (can be composite)
- **Rule** — Use `NOT NULL` constraint to ensure required data is always present
- **Rule** — Use `CHECK` constraint to enforce specific conditions on column values
- **Rule** — Use `DEFAULT` values to automatically populate columns when no value is provided

## Column Defaults
- **Rule** — Set sensible defaults (e.g., `DEFAULT FALSE` for boolean flags, `DEFAULT NOW()` for timestamps)
- **Rule** — Use `DEFAULT CURRENT_TIMESTAMP` or `DEFAULT NOW()` for creation timestamps
- **Rule** — Use `DEFAULT CURRENT_TIMESTAMP ON UPDATE` (via triggers) for modification timestamps
- **Rule** — Avoid applying defaults to columns where values should be explicitly provided

## Audit Columns
- **Rule** — Include `created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL`
- **Rule** — Include `updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL`
- **Rule** — Use triggers to automatically update `updated_at` when rows are modified
- **Rule** — Include `created_by_user_id` and `updated_by_user_id` for user tracking if auditing is required

## Views and Materialized Views
- **Rule** — Create views to simplify complex queries and provide consistent data access abstraction
- **Rule** — Use views to mask table structure changes from application code
- **Rule** — Use materialized views for read-heavy workloads with expensive aggregations or complex joins
- **Rule** — Schedule regular refreshes of materialized views during low-traffic periods
- **Rule** — Add indexes to materialized views on frequently filtered or joined columns
- **Rule** — Include descriptive comments explaining the purpose and usage of views

## Partitioning
- **Rule** — Partition large tables (typically over 1GB) to improve query performance and maintenance
- **Rule** — Use range partitioning for columns with known ranges (e.g., dates, status codes)
- **Rule** — Use list partitioning for columns with distinct, known values (e.g., region codes)
- **Rule** — Use hash partitioning for columns with many unpredictable distinct values
- **Rule** — Choose partitioning key that distributes data evenly and aligns with query patterns
- **Rule** — Regularly monitor partitions and adjust strategy as data grows

## Sharding
- **Rule** — Implement sharding at application level for horizontal scaling across multiple databases
- **Rule** — Use consistent hashing to determine shard placement for data
- **Rule** — Include shard key in table name or schema name for clarity (e.g., `users_shard_1`)
- **Rule** — Document sharding strategy clearly; include shard count and resolution logic in comments