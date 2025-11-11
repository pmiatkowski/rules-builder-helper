## Markdown and Formatting in Comments

### Markdown Support
- **Use standard Markdown syntax** within JSDoc comments for rich formatting
- **Bold text**: `**important text**`
- **Italic text**: `*emphasized text*`
- **Code references**: `` `variableName` ``, `` `functionName()` ``
- **Code blocks**: Use fenced code blocks with language specifier ` ```ts ` or ` ```js `
- **Links**: `[link text](https://url.com)` for external; `{@link SymbolName}` for internal

### Formatting Tables and Lists
- **Tables in JSDoc** using Markdown table syntax when structured data needs documentation
- **Lists in JSDoc** using Markdown unordered (`- `) or ordered (`1. `) lists
- **Avoid excessive formatting** — keep JSDoc readable in source form before rendering
- **Indentation-based lists** may cause issues; use explicit list markers instead