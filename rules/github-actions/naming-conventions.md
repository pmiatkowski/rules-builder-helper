## Naming Conventions

- **Follow the `verb_environment.yml` pattern** for workflow filenames (e.g., `test.yml`, `deploy_production.yml`, `ci_staging.yml`); omit environment suffix if workflow doesn't vary per environment
- **Use clear, descriptive names for jobs** and steps; replace generic identifiers with meaningful descriptions (e.g., instead of `job1`, use `build-and-test-node-project`)
- **Prefix names with reusable markers** if distinguishing between reusable and standard workflows (e.g., `reusable-build.yml` for workflows with `workflow_call` trigger)
- **Use lowercase with hyphens** for workflow and job identifiers; avoid spaces, special characters, or mixed case to maintain YAML parsing consistency