## Performance Optimization

- **Optimize task concurrency** — Configure `concurrency` in `turbo.json` to balance parallel execution with system resources; use `1` for serial execution if needed
- **Enable Remote Caching** — Use Turborepo Remote Caching to share build artifacts across team members and CI/CD pipelines to avoid redundant work
- **Prune unused dependencies** — Leverage Turborepo's `--filter` option and pruning features to reduce Docker image sizes and dependency footprints for specific packages
- **Monitor cache hit rates** — Track cache efficiency to identify opportunities for better task configuration and dependency management
- **Run affected-only tasks in CI** — Use `turbo run build --filter='[HEAD^]...[HEAD]'` to build only packages affected by the current commit to speed up CI pipelines