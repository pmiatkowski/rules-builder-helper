## Scalability Patterns for Large Projects

### Code Splitting Strategies
- **Split utilities by domain** - separate `date-utils.ts`, `string-utils.ts`, `validation-utils.ts`
- **One service per entity** - `user-service.ts`, `payment-service.ts` enables independent maintenance
- **Group related features** - features sharing auth should be in same module
- **Separate concerns vertically** - feature folder contains all layers (components, services, types)

### Avoiding Circular Dependencies
- **Import direction should be downward** - components shouldn't import from services that import components
- **Use barrel files to break circular imports** - re-export through index files
- **Keep shared utilities at center** - avoid cross-importing between feature modules
- **Use dependency injection** - pass dependencies as parameters instead of importing

### Performance Optimization
- **Use tree-shaking with named exports** - avoids importing unused code
- **Lazy load feature modules** - import heavy features only when needed
- **Code split at feature boundaries** - webpack/Vite can split bundle at feature modules
- **Avoid barrel files that export everything** - enables better code splitting

### Team Collaboration
- **Document folder structure in README** - help new team members understand organization
- **Establish naming conventions document** - share this guide with team, enforce via linting
- **Use ESLint to enforce conventions** - automate rule enforcement via `@typescript-eslint/naming-convention`
- **PR reviews should check naming consistency** - maintain standards as codebase grows