## Docker Compose File Structure & Configuration

### File Formatting & Structure

- **Use `.yml` file extension** — Prefer `.yml` (more prevalent) or `.yaml` (both equivalent); name default file `docker-compose.yml`
- **Indent using spaces only** — Use consistent indentation (typically 2 spaces) with no tabs, as YAML is sensitive to indentation and tabs cause parsing errors
- **Place `version` field at top** — Include `version: "3.9"` or higher for compatibility if needed, though modern Docker Compose v2 often doesn't require version field
- **Organize services in alphabetical order** — Maintain consistent ordering for easier navigation in large compose files
- **Sort environment variables alphabetically** — Order variables within each service alphabetically for predictability and easier searching

### Services Definition & Configuration

- **Each service must have a `container_name`** — Match container name to service name for consistency (e.g., `service_name: web` → `container_name: web`)
- **Define standard service structure** — Use consistent ordering: `container_name`, `image` or `build`, `restart`, `ports`, `expose`, `environment`, `volumes`, `networks`, `depends_on`, `healthcheck`
- **Use `image` when pulling from registry** — Specify `image: postgres:15-alpine` when using pre-built images from registry
- **Use `build` when building locally** — Specify `build: ./src` when building images from Dockerfile in compose stack
- **Specify `restart` policy** — Define container behavior on failure: `no` (default), `always`, `on-failure`, or `unless-stopped`
- **Use `build: ./path` with optional configuration** — Configure custom builds with `context`, `dockerfile`, and `args` keys for advanced build scenarios

### Environment Configuration & Secrets Management

- **Use `environment` section for non-sensitive variables** — Define configuration variables that are referenced in container process
- **Load sensitive data from `.env` file** — Use `env_file: .env` or individual `${VARIABLE_NAME}` references for sensitive configuration
- **Add `.env` to `.gitignore`** — Prevent accidental secrets commit by excluding `.env` files from version control
- **Create `.env.example` template** — Provide template showing required variables without sensitive values
- **Reference variables using `${VAR_NAME}` syntax** — Allow Docker Compose to substitute values from environment or `.env` file
- **Quote string values with special characters** — Use quotes for values containing colons, dashes, or spaces (e.g., `env_var: "value:with:colons"`)

### Build Configuration & Optimization

- **Specify `build` context and Dockerfile** for local builds with proper path references and optional arguments
- **Pass build arguments via `args`** — Make dynamic builds possible with build-time variables accessible during build process
- **Use `cache_from` for external cache sources** — Speed up builds when using remote registries by leveraging cached layers
- **Configure build parallelism** — Optimize build performance by controlling parallel build processes when available

### YAML Formatting Best Practices

- **Quote boolean and numeric strings** — Preserve type by quoting (e.g., `"true"`, `"80"`, `"3"`) to avoid parsing as boolean or number
- **Use consistent quote style** — Choose single or double quotes consistently throughout the file
- **Avoid mixing inline and block styles** — Pick one style per file for lists and dictionaries to maintain consistency
- **Use multi-line string syntax for long values** — Use `|` for literal style (preserves newlines) or `>` for folded style (replaces newlines with spaces)
- **Add trailing newline at end of file** — Ensure proper text file formatting and POSIX compliance

### Override Files & Multi-Environment Configuration

- **Create `docker-compose.override.yml`** — Enable local development customizations without modifying main `docker-compose.yml`
- **Use `-f` flag for multiple compose files** — Enable environment-specific configurations: `docker-compose -f docker-compose.yml -f docker-compose.prod.yml up`
- **Later files override earlier definitions** — Order matters for precedence (base config first, environment-specific overrides last)
- **Add `docker-compose.override.yml` to `.gitignore`** — Prevent committing personal customizations when using for local development
- **Name environment-specific files clearly** — Use descriptive names like `docker-compose.prod.yml`, `docker-compose.dev.yml`, `docker-compose.ci.yml`

### Service Dependencies & Startup Order

- **Use `depends_on` for startup order** — Specify service startup order, understanding it checks container start, not readiness
- **Implement `depends_on: condition: service_healthy`** — Wait for dependency's health check to pass before starting dependent service
- **Avoid strict dependencies when possible** — Design services to be resilient with health checks and retry logic in application code
- **Document dependency requirements** — Clearly explain why services depend on each other and what startup order is expected

### Health Checks & Service Monitoring

- **Define comprehensive `healthcheck` configuration** — Include `test` command, `interval`, `timeout`, `retries`, and `start_period` parameters
- **Use appropriate health check commands** — Implement commands that accurately reflect service readiness and health status
- **Configure health check intervals appropriately** — Balance monitoring frequency with resource consumption
- **Document health check behavior** — Explain what health checks verify and how they impact service orchestration

### Documentation & Comments

- **Document compose file purpose** — Add comments explaining overall architecture and service relationships
- **Comment non-obvious configurations** — Explain unusual choices, workarounds, or complex configurations
- **Document environment variables** — Provide clear descriptions of required variables and their impact
- **Include deployment instructions** — Document how to run services in different environments
- **Maintain version compatibility notes** — Document any version-specific requirements or limitations