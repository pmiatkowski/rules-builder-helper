# Security Checklist

- **Rule** — Change default `postgres` superuser password
- **Rule** — Create individual roles for each user/application
- **Rule** — Use SCRAM-SHA-256 authentication
- **Rule** — Enable SSL/TLS for all connections
- **Rule** — Configure `pg_hba.conf` to restrict access by IP/database/user
- **Rule** — Use firewall rules to limit database port access
- **Rule** — Enable row-level security for sensitive data tables
- **Rule** — Implement column-level encryption for PII
- **Rule** — Configure audit logging for all modifications
- **Rule** — Regularly review and audit user permissions
- **Rule** — Backup database encryption keys separately
- **Rule** — Test disaster recovery and backup restoration procedures
- **Rule** — Monitor security logs for suspicious activity
- **Rule** — Keep PostgreSQL updated with latest security patches