## Folder Structure and Organization

### Core Directory Hierarchy
- **src/** - Root of all source code; keep everything organized under this single directory to maintain clarity
- **src/features/** or **src/modules/** - Group code by features or business domains, enabling independent team workstreams and easier feature removal
- **src/components/** - Reusable UI components that can be used across multiple features; place shared components here only if used in 2+ features
- **src/hooks/** - Custom React hooks for stateful logic; use `use` prefix in file names to distinguish from regular functions
- **src/services/** - Business logic layer for API calls, external service integrations, and data transformations; one service per domain entity
- **src/utils/** or **src/lib/** - Utility functions and pure helper functions; keep these small and focused on a single concern
- **src/types/** or **src/models/** - Centralized TypeScript type definitions and interfaces; serves as the source of truth for data structures
- **src/constants/** - Application-wide constants, configuration values, and magic strings; prevents hardcoding and improves maintainability
- **src/styles/** - Global stylesheets, theme definitions, and design tokens; keep styling concerns separate from business logic
- **src/middleware/** - Request/response interceptors, error handlers, and cross-cutting concerns; applies to framework-specific patterns
- **dist/** or **build/** - Compiled output directory; exclude from version control
- **node_modules/** - External dependencies; always exclude from version control

### Feature-Based Structure
- **Recommended for Large Projects** - Organize code by business capabilities rather than technical concerns
- **Independent Feature Modules** - Each feature contains all necessary components, services, and types
- **Team Isolation** - Different teams can work on separate features without conflicts
- **Easy Feature Removal** - Delete entire feature folders when functionality is no longer needed

### Monorepo Structure
- **packages/** - Directory containing independently versioned packages (React components, utilities, configurations)
- **packages/ui/** - UI component library shared across all applications
- **packages/utils/** - Utility functions and helpers
- **packages/eslint-config/** - Shared ESLint configuration
- **packages/ts-config/** - Shared TypeScript configuration
- **apps/** - Directory containing multiple applications or services
- **apps/web/** - Web application
- **apps/api/** - Backend API server
- **apps/admin/** - Administrative dashboard

### Colocation Pattern
- **Test Files Adjacent** - Place test files immediately next to implementation files using `.spec.ts` suffix
- **Component Colocation** - Store component-related styles, constants, and types in the same folder as the component
- **Example Structure** - `user-profile/` folder contains `user-profile.tsx`, `user-profile.spec.ts`, `user-profile.styles.ts`, and `user-profile.types.ts`