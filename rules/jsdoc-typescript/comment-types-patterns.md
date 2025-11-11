## Comment Types and Usage Patterns

### Single-Line Comments
- **Use `//` for brief inline explanations** — should be short and focused on why code exists
- **Single-line comments should explain non-obvious logic** — not restate code
- **Position inline comments above the code** they describe on preceding line or at end of line if space allows
- **Never use single-line comments for public API documentation** — always use JSDoc format

### Multi-Line Comments
- **Use `/* */` for block comments** that aren't JSDoc documentation
- **Never use multi-line comments** where JSDoc (`/**`) should be used
- **Multi-line comments span multiple lines** when explanation is complex; keep focused on single concept per block

### Type Checking Comments
- **@ts-ignore** — Suppresses TypeScript error on single line; deprecated, avoid using
- **@ts-expect-error** — Suppresses TypeScript error with expectation that it will be fixed; preferred over @ts-ignore
- **Always include explanation** with error suppression: `// @ts-expect-error -- API types pending update for string input`
- **Minimum 3 characters** for explanation comment to pass linting standards
- **Error suppression comments should describe the problem** and ideally mention when it will be fixed