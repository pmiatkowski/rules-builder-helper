# Deployment & CI/CD

## Pre-Deployment Checklist
- **Test migrations locally and in staging** — Test all migrations in a local environment and staging environment
- **Verify RLS policies** — Verify RLS policies are correctly configured and tested with multiple user roles
- **Configure environment variables** — Ensure all environment variables are set correctly for the target environment
- **Run linting and type checks** — Run linting and type checks; fix all warnings and errors
- **Execute full test suite** — Execute full test suite (unit, integration, E2E) before deployment
- **Backup production database** — Backup production database before applying migrations

## CI/CD Pipeline
- **Automate testing on commits** — Automate testing on every commit using a CI/CD platform (GitHub Actions, GitLab CI, etc.)
- **Use protected pipelines** — Run migrations in a protected pipeline with manual approval for production
- **Set up staging environment** — Set up staging environment that mirrors production for final validation
- **Implement automated rollback** — Implement automated rollback procedures for failed deployments
- **Monitor post-deployment health** — Monitor application health immediately after deployment for regressions