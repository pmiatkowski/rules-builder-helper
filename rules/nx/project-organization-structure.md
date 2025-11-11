## Project Organization & Structure

- **Workspace Structure** — Organize projects by scope (domain/feature area) rather than technical type, using `apps/` for applications and `libs/` for libraries with scope-based subdirectories
- **Nesting Limit** — Limit project nesting to 2-3 layers maximum to maintain navigation efficiency and consistent folder placement
- **Folder Naming** — Use kebab-case for folder and file names, avoiding special characters and spaces throughout the workspace
- **Co-location Principle** — Keep code that changes together in the same general area to improve navigation and establish clear code ownership
- **Project Reorganization** — Use `@nx/workspace:move` generator when restructuring projects to ensure all references are updated automatically
- **File Organization** — Structure projects with `src/lib/` for implementation, organized into logical subdirectories like `components/`, `services/`, and `types/`
- **Configuration Placement** — Place project-specific configuration files (`tsconfig.json`, `eslint.config.js`, `jest.config.js`) at the project root for clarity