## JSDoc Format and Structure

- **JSDoc comments must use `/**` and `*/` format** with asterisks (`*`) at the beginning of each line; single-line JSDoc (`/** comment */`) should only be used for private/internal symbols, never for exported APIs
- **Each JSDoc block should be preceded by the code element** immediately below it with no blank lines between comment and code
- **No custom indentation or extra formatting** inside JSDoc blocks—use plain text within doc blocks to ensure compatibility with documentation generation tools
- **Line within JSDoc should end with a space before the closing `*/`** to maintain consistent formatting across projects
- **Document publicly exported symbols** with full multi-line JSDoc including all relevant tags (`@param`, `@returns`, `@throws`)
- **Internal/private code** may use simpler comments if the purpose is self-evident; avoid over-documenting obvious code
- **Never document redundant information**—if the code is self-explanatory through clear naming and structure, comments should explain the "why" not the "what"