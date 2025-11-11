## TypeScript-Specific Documentation

### No Redundant Type Information
- **In TypeScript files, don't repeat type information in JSDoc** that TypeScript already provides
- **Example - BAD**: `@param {number} value` when TypeScript signature has `value: number`
- **Example - GOOD**: `@param value - The total amount to process` (description only)
- **Use JSDoc for explaining purpose and behavior** — not restating type information

### Documentation-Only Tags in TypeScript Files
- **Only documentation tags are supported in `.ts` files** by most tools (@param, @returns, @throws, @example, etc.)
- **Type definition tags like @type, @typedef are for JavaScript files** where TypeScript inference isn't available
- **Use TypeScript's built-in types** instead of JSDoc type tags in TypeScript projects

### JSDoc in JavaScript Files
- **Use full JSDoc type information** in JavaScript files (`.js`) where types aren't native
- **@param and @returns types are essential** for IDE assistance in JavaScript
- **@typedef and @callback** enable complex type definitions in JavaScript that approach TypeScript capability
- **TypeScript's `checkJs` compiler option** enables type checking on JSDoc-annotated JavaScript