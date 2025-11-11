# Production Deployment Checklist

- **Rule** — Schema is version-controlled and documented
- **Rule** — All migrations have been tested in staging environment
- **Rule** — Indexes have been created on all filtered and joined columns
- **Rule** — Backup strategy is documented and tested
- **Rule** — PITR configuration is enabled and validated
- **Rule** — Replication is configured for high availability if required
- **Rule** — Monitoring and alerting are configured for all critical metrics
- **Rule** — Logging is enabled and logs are centralized
- **Rule** — Security hardening has been completed (SSL, authentication, permissions)
- **Rule** — Performance testing shows acceptable query latencies
- **Rule** — Connection pooling is configured and tested
- **Rule** — Disaster recovery procedures are documented and tested
- **Rule** — Application error handling for database failures is implemented
- **Rule** — Runbooks for common operational tasks are prepared