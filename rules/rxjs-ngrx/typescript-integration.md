## Typing & TypeScript Integration

- **Avoid classes, prefer interfaces** - Use interfaces/types for data structures; classes introduce OOP concepts that conflict with Redux immutability principles
- **Use union types instead of enums** - For state variations, use `type Status = 'loading' | 'success' | 'error'` over enums for better tree-shaking
- **Enable TypeScript strict mode** - Compile with `strict: true`; catches null/undefined issues and enforces explicit typing in store interactions
- **Use discriminated unions for action types** - Action payloads with shared discriminator property enable exhaustive type checking on state updates
- **Leverage readonly properties** - Mark state interfaces properties as readonly; TypeScript prevents accidental mutations at compile time