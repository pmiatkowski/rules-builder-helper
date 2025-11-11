## Build & Deployment

### Build Configuration
- **Consistent Build Configuration** — Use consistent build tools and configurations across all micro-frontends; simplifies troubleshooting and knowledge sharing.

### Target Specification
- **Target Environment Specification** — Explicitly specify the target environment (browsers, Node.js versions) for each micro-frontend; prevents compatibility issues.

### Filename Generation
- **Automatic Filename Generation** — Configure module federation to generate deterministic filenames with versioning (e.g., remoteEntry.v1.2.3.js); enables caching while allowing version updates.

### Environment Builds
- **Separate Development and Production Builds** — Maintain distinct configurations for development (fast rebuild, no minification) and production (optimized, minified); improves DX and performance.

### CI/CD Pipeline
- **CI/CD Pipeline for Each MFE** — Implement separate CI/CD pipelines for each micro-frontend; enables independent testing and deployment without blocking other teams.

### Deployment Notifications
- **Deployment Notifications** — Notify consuming applications when a new version is deployed; enables coordinated testing if needed.

### Rollback Strategy
- **Rollback Strategy** — Maintain ability to quickly rollback to previous versions; implement by maintaining multiple versions accessible simultaneously or via URL versioning.

### Atomic Deployments
- **Atomic Deployments** — Ensure deployments are atomic at the micro-frontend level; either a version is fully deployed or it is not, preventing partial deployments.