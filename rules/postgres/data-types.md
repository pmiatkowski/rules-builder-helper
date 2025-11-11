# Data Types

## String Types
- **Rule** — Prefer `TEXT` for variable-length strings without length constraints
- **Rule** — Use `VARCHAR(n)` only when you need to enforce a maximum length limit to prevent excessively long data
- **Rule** — Avoid `CHAR(n)` because it pads with spaces and offers no performance benefits; wastes storage
- **Rule** — PostgreSQL treats `VARCHAR` and `VARCHAR(n)` identically in performance and storage

## Numeric Types
- **Rule** — Use `BIGINT` for primary keys and numeric IDs to avoid overflow issues
- **Rule** — Use `INTEGER` for regular numeric fields when range is guaranteed within INT limits
- **Rule** — Avoid `SMALLINT` unless storage optimization is critical; performance gains are negligible
- **Rule** — Use `NUMERIC(precision, scale)` for monetary values to avoid floating-point precision issues
- **Rule** — Use `DECIMAL` as alias for `NUMERIC` for currency and financial data
- **Rule** — Avoid floating-point types (`REAL`, `DOUBLE PRECISION`) for financial calculations

## Date and Time Types
- **Rule** — Use `TIMESTAMP` for date and time combined (with timezone recommendations)
- **Rule** — Use `TIMESTAMP WITH TIME ZONE` (or `TIMESTAMPTZ`) for distributed systems to store UTC times
- **Rule** — Use `DATE` for date-only values without time component
- **Rule** — Use `TIME` for time-only values without date component
- **Rule** — Never store date/time values as strings—leverage PostgreSQL's date/time functionality
- **Rule** — Use `INTERVAL` for duration or time difference calculations

## Boolean Type
- **Rule** — Use `BOOLEAN` (aliased as `BOOL`) for true/false values
- **Rule** — Never use integers (0/1) or strings to represent boolean values
- **Rule** — Default column to `NOT NULL DEFAULT FALSE` to avoid NULL ambiguity

## UUID Type
- **Rule** — Use `UUID` data type for globally unique identifiers in distributed systems
- **Rule** — Store UUIDs as `UUID` type, not as `TEXT` or `VARCHAR`
- **Rule** — Use `gen_random_uuid()` function to generate random UUIDs or `uuid_generate_v4()` (if uuid-ossp extension enabled)
- **Rule** — UUID v4 (random) is generally preferred for security; UUID v1 can expose server information

## JSON/JSONB Type
- **Rule** — Use `JSONB` for JSON storage as it's more efficient than `JSON` type
- **Rule** — `JSONB` supports indexing and offers better query performance
- **Rule** — Avoid storing `jsonb[]` arrays; instead use single `JSONB` column containing JSON array
- **Rule** — Use `JSONB` for semi-structured data; avoid for highly structured data that should use proper tables

## ENUM Type
- **Rule** — Use `ENUM` for columns with small fixed value sets (typically within a dozen values)
- **Rule** — `ENUM` offers performance, storage, and maintainability advantages over integers or strings
- **Rule** — Do not use `ENUM` for large or frequently changing value sets; use lookup tables with foreign keys instead
- **Rule** — Create descriptive enum names that clearly indicate the purpose and domain

## Array Type
- **Rule** — Use `ARRAY` types for fixed-size collections of homogeneous data
- **Rule** — Example: `TEXT[]` for arrays of text, `INTEGER[]` for numeric arrays
- **Rule** — Prefer proper normalized tables with relationships over array columns when possible
- **Rule** — Index array columns if they're used frequently in queries

## Network Address Types
- **Rule** — Use `INET` for IPv4 and IPv6 addresses with optional netmask
- **Rule** — Use `CIDR` for network address specification with required netmask
- **Rule** — Use `MACADDR` for MAC addresses if needed

## Geometric Types
- **Rule** — Use `POINT`, `LINE`, `LSEG`, `BOX`, `PATH`, `POLYGON`, `CIRCLE` for geometric data
- **Rule** — Use `GEOMETRY` or `GEOGRAPHY` (PostGIS extension) for spatial data in mapping applications