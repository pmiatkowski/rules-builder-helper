## Plugin Development

- **Convention Encoding** — Use Nx plugins to encode organizational conventions into code; plugins ensure consistency without manual enforcement
- **Inference Plugins** — Prefer inference plugins over generators to reduce boilerplate and automatically detect project configurations
- **Secondary Entry Points** — Create secondary entry points for plugins to allow granular imports and avoid loading unnecessary code at runtime
- **Project-Centric Approach** — Implement project-centric plugin approach (single pass per project) rather than file-centric for large monorepos to improve performance
- **Plugin Documentation** — Document plugin configuration schema and provide examples of common use cases
- **Plugin Configuration** — Provide clear configuration examples and schema documentation for plugin consumers
- **Performance Optimization** — Optimize plugin performance for large monorepos using project-centric rather than file-centric approaches