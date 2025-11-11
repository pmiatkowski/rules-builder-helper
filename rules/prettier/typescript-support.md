## TypeScript-Specific Considerations

### Parser Selection
- TypeScript projects default to `typescript` parser if `*.ts`/`*.tsx` detected
- `babel-ts` parser provides Babel compatibility but may format differently for edge cases
- Use consistent parser across team; differences in parser selection cause formatting inconsistencies
- Specify parser explicitly in config to avoid auto-detection surprises

### TSX File Handling
- TSX files require explicit parser configuration if separate from `.ts` files
- Can use `overrides` to apply `typescript` parser to `["*.ts", "*.tsx"]` pattern
- JSX-specific options (`jsxSingleQuote`, `bracketSameLine`) apply to both `.jsx` and `.tsx` files

### Type Annotation Formatting
- Prettier preserves type annotations and only formats spacing around them
- Type comments and JSDoc descriptions are preserved exactly as written
- Arrow function parameters with types: `(param: Type) => result` formatted consistently

### TypeScript-Specific Parser Behavior
- TypeScript parser handles experimental features and decorators differently than Babel
- `typescript` parser may reject certain JavaScript syntax that `babel-ts` accepts
- Consider project's TypeScript version and feature usage when selecting parser
- For mixed TS/JS projects, use `overrides` to apply appropriate parsers per file type