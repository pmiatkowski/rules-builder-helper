## Project Configuration

### tsconfig.json Setup
- **Enable `checkJs: true`** to validate JavaScript files with JSDoc types
- **Enable `allowJs: true`** to include JavaScript files in TypeScript project
- **Set `strict: true`** for strictest type checking; works with JSDoc type annotations
- **These settings enable JSDoc to provide same type safety** as native TypeScript

### ESLint Configuration
- **Install @typescript-eslint/eslint-plugin** for TypeScript linting
- **Use eslint-plugin-tsdoc** rule to validate TSDoc format
- **Configure rules to enforce**:
  - JSDoc presence on public symbols
  - @param/@returns on all functions
  - Prohibition of unsupported tags
  - Consistent formatting

### IDE Configuration
- **VS Code automatically shows JSDoc** in hover tooltips and autocomplete
- **Configure JSDoc snippet helpers** to auto-generate comment templates
- **Enable JSDoc highlighting** for better source readability
- **Hover over imports to verify JSDoc** is rendering correctly