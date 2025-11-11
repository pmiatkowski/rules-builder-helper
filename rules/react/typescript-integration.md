## TypeScript Integration

- **Enable strict mode** — Set "strict": true in tsconfig.json to enable noImplicitAny, strictNullChecks, strictFunctionTypes, and other type safety features
- **Type all props explicitly** — Define prop interfaces/types at component top; use interface or type for explicit prop validation and IDE autocomplete
- **Type state and context** — Annotate useState with types; define context default values and useContext return types for type safety
- **Use utility types** — Leverage Pick, Omit, Partial, Record, etc. for composable, maintainable type definitions
- **Avoid any type** — Never use any type; use unknown when truly unknown, then narrow type; any defeats TypeScript's purpose
- **Type event handlers properly** — Use React.MouseEvent, React.ChangeEvent, React.FormEvent for type-safe event handling with proper signatures
- **Define return types for functions** — Explicitly type function return values including void for callbacks; helps catch logic errors early
- **Use discriminated unions for complex types** — For state with multiple variants, use discriminated unions (e.g., {type: 'loading'} | {type: 'success', data: T}) for exhaustive checking