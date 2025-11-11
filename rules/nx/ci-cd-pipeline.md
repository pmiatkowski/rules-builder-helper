## CI/CD Pipeline

- **Trunk-Based Development** — Configure CI to use trunk-based development: merge short-lived feature branches to main frequently to avoid divergence
- **Affected Commands in CI** — Set up CI to run affected commands against latest successful main branch commit to determine which projects changed
- **Merge Queues** — Use merge queues or similar mechanisms to prevent concurrent main branch changes from causing test conflicts
- **Parallel Execution** — Configure parallel task execution in CI using Nx's distribution features to reduce total pipeline time
- **Pre-commit Checks** — Require passing lint and test checks before allowing commits to main branch
- **Git Ignore Configuration** — Use `.gitignore` to exclude: `node_modules/`, `dist/`, `build/`, `.env.local`, `.local.env`, `*.log` files
- **Tool Cache Exclusion** — Configure `.gitignore` to exclude tool-specific caches: `.nx/cache/`, `.angular/`, `.eslintcache/`, `.vite/`
- **Commit Message Standards** — Use consistent commit messages following conventional commits format: `type(scope): description`
- **Security Integration** — Integrate dependency security auditing as part of the CI pipeline
