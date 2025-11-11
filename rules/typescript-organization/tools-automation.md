## Tools and Automation

### ESLint Configuration for Naming
- Use `@typescript-eslint/naming-convention` rule to enforce conventions
- Configure rules for variables, functions, classes, enums
- Run ESLint in pre-commit hooks to catch violations before commit
- Configure IDE (VS Code) to highlight naming violations in real-time

### Path Aliases (TypeScript)
- **Configure in tsconfig.json:** `"paths": { "@/*": ["src/*"] }`
- **Enables consistent imports:** `import { User } from '@/types/user'` instead of relative paths
- **Simplifies refactoring:** moving files doesn't break imports

### Pre-commit Hooks
- Run ESLint and TypeScript type checking before commits
- Use tools like Husky to automate pre-commit checks
- Prevents pushing code that violates naming conventions

### IDE Extensions
- **VS Code ESLint extension** - highlights naming violations as you type
- **TypeScript extension** - provides autocomplete and error checking
- **Prettier extension** - auto-formats code on save (configure for consistency)