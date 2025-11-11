## Dependency Management

- **Centralized Version Management** — Centralize version management in root `package.json`; avoid specifying different versions of the same library across the workspace
- **Workspace Protocols** — Use workspace protocols (e.g., `workspace:*`) in dependent project package.json files to always reference the root version
- **Version Pinning** — Pin external dependency versions in root `package.json`; avoid floating versions to ensure predictability
- **Security Auditing** — Regularly audit dependencies for security vulnerabilities using `npm audit` or similar tools as part of CI pipeline
- **Peer Dependencies** — Document required peer dependencies explicitly in project `package.json` to communicate compatibility requirements
- **Dependency Monitoring** — Monitor dependency graph size; large projects should be split into smaller, more focused libraries
- **Linear Dependencies** — Avoid overly granular libraries that import from many other libraries; aim for clear, linear dependency chains