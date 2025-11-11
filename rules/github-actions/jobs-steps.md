## Jobs & Steps

- **Define job-level name** with the `name:` field for clarity in workflow runs; distinguishes display name from job identifier
- **Use meaningful step names** via `name:` field to describe action purpose; appears in workflow logs and helps with debugging
- **Structure jobs logically** with `needs:` keyword to define dependencies; allows sequential execution and prevents independent jobs from running out of order
- **Add `id:` field to steps** when outputs are needed; enables reference to step results via `${{ steps.<id>.outputs.<name> }}`
- **Use `continue-on-error: true`** for non-critical steps only (e.g., optional linting); workflow continues even if step fails, useful for reporting-only steps
- **Implement matrix strategy** for testing multiple configurations (Node versions, OS, environments); parallelize testing across versions via `strategy.matrix`
- **Use environment-specific job configurations** to run different jobs per environment; deploy staging jobs on `develop` branch, production jobs on `main` branch only