# Version Control and CI/CD

## Schema Migration
- **Rule** — Use migration tools (Flyway, Liquibase, pgMigrations) for version-controlled schema changes
- **Rule** — Number migrations sequentially: `V001__initial_schema.sql`, `V002__add_users_table.sql`
- **Rule** — Include both migration (up) and rollback (down) scripts for reversibility
- **Rule** — Test migrations in staging environment before production deployment
- **Rule** — Document migration purpose and rationale in comments

## Testing
- **Rule** — Include database schema tests in CI/CD pipeline
- **Rule** — Test constraint definitions to ensure data integrity
- **Rule** — Test index effectiveness using query explain plans
- **Rule** — Test backup and recovery procedures regularly
- **Rule** — Use staging environment that mirrors production for testing

## Deployment
- **Rule** — Deploy schema changes separately from application code
- **Rule** — Use blue-green deployments for zero-downtime schema updates
- **Rule** — Validate schema after deployment to ensure consistency
- **Rule** — Maintain backup before schema changes for quick rollback
- **Rule** — Monitor application errors immediately after deployment