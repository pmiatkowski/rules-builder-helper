## TSDoc Standards

### TSDoc Overview
- **TSDoc is Microsoft's standardization** of JSDoc for TypeScript — superset of JSDoc with stricter syntax
- **Install ESLint plugin** (`eslint-plugin-tsdoc`) to enforce TSDoc syntax in projects using it
- **Configure tsdoc.json** in project root for consistent parsing across documentation tools
- **TSDoc improves consistency** across tools like API Extractor, TypeDoc, and VS Code

### Common TSDoc-Specific Features
- **Markdown support is first-class** in TSDoc — use markdown for rich formatting
- **Custom tag definitions** via `tsdoc.json` for project-specific documentation needs
- **Cross-package referencing** with {@link} supports importing symbols from other packages
- **Strict and lax parsing modes** available for different project maturity levels

### TSDoc Configuration
- **Create tsdoc.json file** in project root same directory as tsconfig.json
- **Extend Microsoft's base configuration** — `"extends": ["@microsoft/api-extractor/extends/tsdoc-base.json"]`
- **Define custom tags** if project needs specific documentation patterns
- **ESLint validation** reports misspelled or unsupported tags when configured