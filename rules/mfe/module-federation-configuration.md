## Module Federation Configuration

### Shared Dependencies
- **Configure Shared Dependencies Explicitly** — Specify which npm packages are shared between host and remote applications using `shared` configuration; minimizes bundle duplication and ensures singleton libraries (like React) load once.

### Singleton Management
- **Define Singleton Dependencies** — Mark critical libraries that must exist only once globally (e.g., React, Angular) with `singleton: true` to prevent version conflicts and duplicate instances in memory.

### Version Management
- **Use Semantic Versioning for Shared Libraries** — Apply semantic versioning to all shared dependencies; enables predictable versioning strategy and clear communication of breaking changes.

- **Set Exact Version Requirements for Singleton Packages** — Use exact version numbers (no `^` or `~`) for singleton dependencies to guarantee precise compatibility; prevents unforeseen issues from minor/patch version differences.

### Dynamic Loading
- **Configure Dynamic Module Loading** — Use dynamic imports with Promise-based configuration to load remote modules at runtime; allows flexibility in remote URLs and environment-specific configurations.

### Environment Configuration
- **Separate Configuration by Environment** — Maintain distinct module federation configurations for development, staging, and production environments; ensures correct remote endpoints are used in each context.

### Application Versioning
- **Version Remote Applications** — Include version information in remote entry points and exposed modules; enables tracking of which versions are deployed and facilitates rollback strategies.