## Caching & Performance

- **Cacheable Operations** — Define cacheable operations in `nx.json` `targetDefaults` for reproducible tasks like `build`, `test`, `lint`, `e2e`
- **Cache Inputs** — Configure task inputs to specify which files trigger cache invalidation; include source files, configuration, and environment-specific inputs
- **Cache Outputs** — Configure task outputs to specify generated directories; be explicit for non-standard output paths beyond default `dist/` and `build/`
- **Affected Commands** — Use `nx affected` commands in CI to rebuild only affected projects: `nx affected:build`, `nx affected:test`, `nx affected:lint`
- **Remote Caching** — Enable remote caching via Nx Cloud to share built artifacts and test results across CI agents and developers
- **Computation Caching** — Use computation caching aggressively to avoid rebuilding unchanged projects
- **Named Inputs** — Use named inputs in `nx.json` to create reusable, understandable input definitions for multiple tasks
- **Build Profiling** — Profile and optimize build times regularly; use `nx graph` to visualize and identify problematic dependencies
- **Dependency Graph Optimization** — Monitor dependency graph size and optimize by splitting large projects into smaller, focused libraries