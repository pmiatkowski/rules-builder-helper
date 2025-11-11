# Security Best Practices

## Authentication and Access Control
- **Rule** — Change default `postgres` superuser password immediately after installation
- **Rule** — Create individual roles for each user or application; avoid shared accounts
- **Rule** — Use SCRAM-SHA-256 for password authentication (default and recommended)
- **Rule** — Avoid `md5`, `trust`, `peer`, `ident`, and `password` authentication methods
- **Rule** — Use external authentication (LDAP, Kerberos) for centralized identity management in enterprise
- **Rule** — Use certificate-based authentication for machine-to-machine communication

## Role-Based Access Control (RBAC)
- **Rule** — Apply principle of least privilege: Grant only necessary permissions for each role
- **Rule** — Create role hierarchies for permission management and delegation
- **Rule** — Use `GRANT` and `REVOKE` commands to manage permissions precisely
- **Rule** — Separate roles by function: read-only, read-write, administrative roles
- **Rule** — Use `CREATE ROLE` for groups and `CREATE USER` (alias for role with login) for users
- **Rule** — Regularly audit permissions: `SELECT * FROM information_schema.table_privileges;`

## Row-Level Security (RLS)
- **Rule** — Implement RLS policies to restrict data access at row level based on user attributes
- **Rule** — Use `CREATE POLICY` to define access rules for `SELECT`, `INSERT`, `UPDATE`, `DELETE`
- **Rule** — Enable RLS on tables: `ALTER TABLE table_name ENABLE ROW LEVEL SECURITY;`
- **Rule** — Test RLS policies thoroughly; incorrect policies can expose data or deny legitimate access

## Encryption
- **Rule** — Use SSL/TLS to encrypt connections between applications and PostgreSQL
- **Rule** — Configure `ssl = on` in `postgresql.conf` and provide certificate and key files
- **Rule** — Use `sslmode=require` in connection strings to enforce SSL
- **Rule** — Consider column-level encryption for highly sensitive data using PostgreSQL extensions
- **Rule** — Encrypt backups and WAL archives in transit and at rest

## Superuser Management
- **Rule** — Use `postgres` superuser only for critical maintenance tasks
- **Rule** — Create separate dedicated superuser for administrative operations if possible
- **Rule** — Monitor all superuser activity through comprehensive logging and auditing
- **Rule** — Limit access to superuser role; require strong authentication
- **Rule** — Disable superuser role login if possible; use `sudo` or equivalent for OS-level access

## Password Policies
- **Rule** — Use strong, complex passwords with minimum 16 characters including special characters
- **Rule** — Store passwords using SCRAM-SHA-256; never plain text or weak hashing
- **Rule** — Enforce password rotation policies and expiration where applicable
- **Rule** — Implement password history to prevent reuse of old passwords
- **Rule** — Disable default `postgres` user login; create new administrative accounts

## Audit Logging
- **Rule** — Enable comprehensive logging: `logging_collector = on`
- **Rule** — Log all administrative operations: `log_statement = 'all'` for audit tables
- **Rule** — Log connection attempts: `log_connections = on`, `log_disconnections = on`
- **Rule** — Log authentication failures: `log_auth_delay = 1s` to track attempts
- **Rule** — Centralize and backup logs separately from database to prevent tampering
- **Rule** — Set `log_min_duration_statement` to identify slow or problematic queries

## Network Security
- **Rule** — Bind PostgreSQL to specific IP addresses, not all interfaces (`0.0.0.0`)
- **Rule** — Use `pg_hba.conf` to restrict connections by IP address, database, user, and authentication method
- **Rule** — Use firewall rules to restrict database port access to authorized clients only
- **Rule** — Place database in private network; use VPN or SSH tunneling for remote access
- **Rule** — Disable unnecessary database extensions to reduce attack surface

## Sensitive Data Protection
- **Rule** — Never log or display passwords in any form
- **Rule** — Encrypt sensitive data before storage using application-level encryption
- **Rule** — Use parameterized queries to prevent SQL injection attacks
- **Rule** — Sanitize all user input at application layer before database operations
- **Rule** — Use views and column-level security to hide sensitive data from certain roles