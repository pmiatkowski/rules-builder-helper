## Dockerfile Structure & Best Practices

### Naming & Formatting

- **Use UPPERCASE for all Dockerfile instructions** — Use uppercase format (e.g., `FROM`, `RUN`, `COPY`, `CMD`) by convention to distinguish instructions from arguments, even though Docker instructions are case-insensitive
- **Comment format: Use `#` symbol** — Place comments at the beginning of lines to explain complex logic or sections, as comments are ignored by the Docker parser
- **Keep comments concise** — Focus comments on explaining the "why" rather than "what" to clarify intent for maintainability purposes

### Image Selection & Base Images

- **Use official base images from Docker Hub library** — Select official images for security, reliability, and regular updates from maintained and trusted sources
- **Use minimal/distroless base images** — Choose lightweight base images (e.g., `alpine`, `debian:slim`, `distroless/base`) to reduce attack surface, image size, and vulnerability exposure
- **Always specify explicit version tags** — Avoid using `latest` tag which is unpredictable and causes unexpected behavior in builds and deployments
- **Use specific digest hashes** — Use `image@sha256:hash` format when maximum reproducibility and security verification is required to prevent unexpected image mutations

### Instruction Ordering & Build Cache Optimization

- **Place stable/less-frequently-changing instructions early** — Order Dockerfile instructions with stable operations (e.g., `FROM`, base OS setup) early to maximize cache reusability
- **Order instructions to avoid cache invalidation** — Position expensive operations (dependency installation) near the start and frequently-changing code near the end
- **Copy dependency files separately before application code** — Use pattern like `COPY requirements.txt`, then `RUN pip install`, then `COPY . .` to cache dependency layer independently from code changes
- **Use explicit `COPY` of only required files** — Copy only necessary files rather than entire context to minimize context size and cache invalidation triggers

### COPY vs ADD Usage

- **Prefer `COPY` over `ADD`** — Use `COPY` for copying files from host to container as it's more transparent, predictable, and doesn't perform automatic unpacking or URL fetching
- **Only use `ADD` when needed** — Use `ADD` only when automatic extraction of archives (`.tar`, `.tar.gz`) or remote URL fetching is specifically required
- **Always use `COPY --chown=<user>:<group>`** — Set file ownership during copy operations to prevent permission issues when running as non-root user

### Multi-Stage Builds

- **Use multi-stage builds** — Separate build environment from runtime environment to reduce final image size by excluding build tools, dependencies, and intermediate artifacts
- **Name build stages clearly** — Use descriptive stage names (e.g., `FROM golang:1.20 AS builder`) for better readability and maintenance
- **Copy only necessary artifacts** — Use `COPY --from=<stage-name>` to copy only required artifacts from builder stage to final stage
- **Create reusable base stages** — Define common base stages when multiple images share similar setup to avoid duplication and improve build efficiency

### Layer Minimization & Optimization

- **Combine related RUN commands** — Use `&&` and `\` for line continuation to reduce number of layers, resulting in smaller images and better cache efficiency
- **Clean up package manager caches** — Remove cache files in the same `RUN` layer (e.g., `rm -rf /var/apt/cache/*` for apt or use `--no-cache-dir` for pip) to reduce image bloat
- **Minimize context size** — Use `.dockerignore` file to exclude unnecessary files (logs, test files, node_modules, `.git`, `.env`, IDE configs) to speed up builds
- **Order commands within `RUN` statements strategically** — Process from least to most likely to fail to allow earlier exit without wasting resources

### Working Directory & File Management

- **Always set `WORKDIR` explicitly** — Define working directory early in the Dockerfile to create consistent reference point for subsequent commands
- **Use absolute paths** — Use absolute paths for `WORKDIR` and file operations (e.g., `/app` instead of `./app`) to avoid ambiguity
- **Set file permissions explicitly** — Use `RUN chmod` where needed and make executables owned by root and not world-writable to enforce immutability
- **Avoid using root user** — Create dedicated non-root user early and switch to it with `USER` instruction for security compliance

### User & Security Configuration

- **Create and use a non-root user** — Run applications with non-privileged user to reduce privilege escalation risks and follow least-privilege principle
- **Build user creation pattern** — Create group first, then user in same RUN command to minimize layers and ensure consistency
- **Set `USER` instruction near the end** — Switch to non-root user after all privileged operations (package installation, permission changes) are complete
- **Make executables owned by root** — Set read-only permissions where applicable to prevent executing user from modifying binaries/scripts
- **Never hardcode secrets** — Avoid embedding passwords, API keys, or tokens in Dockerfile; use build arguments, Docker Secrets, or environment variables at runtime

### Ports & Network Configuration

- **Use `EXPOSE` instruction** — Document which ports the container listens on using `EXPOSE` for improved clarity in documentation and orchestration
- **Only expose necessary ports** — Keep unexposed ports internal for more secure service-to-service communication

### Health Checks & Startup Configuration

- **Include `HEALTHCHECK` instruction** — Enable Docker to monitor container health periodically with format: `HEALTHCHECK --interval=30s --timeout=10s --retries=3 --start-period=40s CMD <test-command>`
- **Use `CMD` with array format (exec form)** — Use `["executable", "param1", "param2"]` instead of shell form to avoid shell interpretation issues and ensure clean process termination
- **Understand `ENTRYPOINT` vs `CMD` distinction** — `ENTRYPOINT` defines container's main executable while `CMD` provides default arguments
- **Avoid combining `ENTRYPOINT` and `CMD`** — Use one or the other for clarity unless parameterizable arguments are specifically needed

### Labels & Metadata

- **Add `LABEL` instruction** — Attach metadata like version, maintainer, description, license, build date, and git commit using format: `LABEL key="value" another-key="value"`
- **Use reverse DNS naming convention** — Follow `com.example.version` format for label keys to avoid duplication and collisions with third-party tools
- **Label with build information** — Include git tags, release dates, licenses, and authors for image organization, filtering, and compliance tracking
- **Combine multiple labels** — Group related labels in single `LABEL` instruction to reduce layers

### Build Arguments & Environment Variables

- **Use `ARG` for build-time variables** — Define build-time variables (e.g., `ARG NODE_VERSION=18`) that are accessible during build but not in running container
- **Use `ENV` for runtime environment variables** — Set variables available to container process that can be overridden with `docker run -e`
- **Place `ARG` statements before `FROM`** — Position cross-stage arguments before `FROM` in multi-stage builds, with context-specific args after `FROM` in respective stages
- **Document arguments** — Add comments to clarify purpose and expected values of build arguments

### Logging & Output Configuration

- **Log to stdout or stderr** — Configure applications to write logs to stdout/stderr instead of files to enable Docker logging drivers and log aggregation
- **Configure application logging** — Set up applications to write logs directly to stdout/stderr for centralized log collection using Docker logging drivers