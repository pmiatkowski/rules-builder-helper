## Anti-Patterns to Avoid

### Type Assertions

- **Avoid type assertions (as) unless absolutely necessary** — Type assertions bypass type safety
- **Type assertions bypass type safety** — Use only when you know better than compiler
- **Use type guards instead of assertions when possible** — Safer type narrowing
- **Never use double assertions (as unknown as Type)** — Indicates serious type mismatch

### Any and Unknown Abuse

- **Don't use any as escape hatch from type system** — Defeats purpose of TypeScript
- **Don't use unknown without proper type narrowing** — Always narrow before use
- **Adding eslint disables for any defeats the purpose** — Fix types instead of suppressing warnings

### Excessive Inheritance

- **Avoid deep inheritance hierarchies** — More than 2-3 levels becomes unwieldy
- **Prefer composition and interfaces over class inheritance** — More flexible design
- **Don't inherit for code reuse** — Use composition instead

### Callback Hell

- **Use async/await instead of nested callbacks** — More readable async code
- **Break complex async flows into smaller functions** — Improve maintainability
- **Use Promise combinators (all, race, allSettled)** — Handle multiple promises elegantly

### Ignoring Compiler Errors

- **Never use @ts-ignore without understanding the error** — Understand why error occurs
- **Fix the root cause rather than suppressing errors** — Address underlying issues
- **If suppression is necessary, use @ts-expect-error with explanation** — Document why suppression is needed
