## Configuration Management

### Pragma & Gradual Adoption
- **requirePragma** — Only formats files with special pragma comment (`/** @format */` or `/** @prettier */`) at top (default: false); enables gradual migration in large codebases; useful when transitioning unformatted projects to Prettier formatting
- **insertPragma** — Automatically adds pragma comment to top of formatted files (default: false); documents that file has been formatted with Prettier; combines with `requirePragma` for tracking formatted status

### Overrides & File-Specific Rules
- **overrides** — Array of config objects with `files` glob pattern and per-file `options`; enables different formatting rules for different file types (e.g., 80 printWidth for markdown, 100 for TypeScript); allows consistency across polyglot projects

### Override Examples
- Markdown files can use different `printWidth` for better prose readability
- JSON files might have increased `printWidth` or modified `trailingComma` behavior
- CSS/SCSS can have separate indentation rules
- Test files might have special formatting conventions

### Configuration File Precedence
- Project-level `.prettierrc.json`, `.prettierrc.js`, or `prettier.config.js` take highest priority
- Package.json `prettier` field serves as fallback configuration source
- `.editorconfig` can provide fallback values for tab width and line endings
- Root configuration only file used; no cascading configuration across subdirectories

### Ignore Patterns
- Use `.prettierignore` file with gitignore-compatible syntax for excluded files/directories
- Common exclusions: `build/`, `dist/`, `node_modules/`, `.next/`, `coverage/`
- Cannot configure ignores directly in `.prettierrc` (design limitation); must use separate `.prettierignore` file