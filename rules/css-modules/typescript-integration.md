## TypeScript Integration

- **Type Declarations** — Declare CSS Module types in a global declaration file (`*.d.ts`) to enable type checking and IDE autocompletion
- **Basic Type Support** — Use `declare module '*.module.css' { const classes: { readonly [key: string]: string }; export default classes; }` for basic type support
- **Typed CSS Modules** — Consider using typed CSS Modules plugins for more accurate type generation that includes specific exported class names
- **Explicit Typing** — Import CSS Module types as `const styles: Record<string, string>` or similar when strict typing is required
- **Strict Mode** — Enable strict mode in TypeScript to catch typos in CSS class names at compile time rather than runtime