## Turborepo Configuration

- **Define clear task dependencies** — Use `dependsOn` in `turbo.json` to specify task ordering; use `^build` syntax to indicate dependency on the same task in dependent packages
- **Set cache outputs explicitly** — Specify `outputs` in turbo.json for each task to define which files Turborepo should cache (e.g., `dist/**`, `.next/**`, `coverage/**`)
- **Configure cache inputs** — Define `inputs` in task configuration to specify which file changes should invalidate the cache
- **Use globalDependencies for environment files** — List files in `globalDependencies` (e.g., `.env`) that, when changed, should invalidate all task caches
- **Disable caching for long-running tasks** — Set `"cache": false` and `"persistent": true` for dev servers and watch mode tasks that should never be cached
- **Mark persistent tasks explicitly** — Use `"persistent": true` for long-running processes like dev servers; persistent tasks cannot have other tasks depend on them
- **Define setup tasks for persistent dependencies** — Create non-persistent "setup" tasks (like `setup-dev`) for initializing dependencies of persistent tasks rather than making persistent tasks depend on other persistent tasks