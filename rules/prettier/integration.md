## Integration & Workflow

### ESLint & Prettier Integration

#### Conflict Prevention
- Install `eslint-config-prettier` to disable ESLint formatting rules that conflict with Prettier
- Add `"extends": ["prettier"]` at END of ESLint config extends array (must be last)
- Order matters: Prettier config should override ESLint formatting rules
- Never run formatters in opposite order; run ESLint first, then Prettier

#### Recommended Setup
- ESLint handles code quality, correctness, and best practices
- Prettier handles only code formatting and style consistency
- `eslint-plugin-prettier` integrates Prettier as ESLint rule (optional but helpful)
- Coordinate `semi`, `singleQuote`, `trailingComma`, and `arrowParens` between both tools

### Editor Integration

#### VS Code Setup
- Install `esbenp.prettier-vscode` extension
- Set `"editor.defaultFormatter": "esbenp.prettier-vscode"` in workspace settings
- Enable `"editor.formatOnSave": true` for automatic formatting on file save
- Use `prettier.requireConfig: true` to only format projects with explicit config

### Command Line Execution
- `npx prettier --write src/` — Format files and apply changes
- `npx prettier --check src/` — Check if files are formatted without modifying
- `npx prettier --write --range-start 0 --range-end 100 file.ts` — Format specific line range
- Prettier can format files via stdin: `echo "code" | prettier --stdin-filepath file.ts`

### Recommended Package.json Scripts
- `"format": "prettier --write ."` — Formats all files in project
- `"format:check": "prettier --check ."` — Validates formatting without changes
- `"format:staged": "prettier --write"` — Formats staged files via git hooks