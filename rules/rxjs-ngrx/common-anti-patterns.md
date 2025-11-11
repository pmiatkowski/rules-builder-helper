## Common Anti-Patterns to Avoid

- **Never call subscribe() in components for initial loads** - Use async pipe or effect-driven initialization instead
- **Avoid nested subscription callbacks** - This breaks reactive principles; use map/switchMap/mergeMap operators instead
- **Don't expose Subject instances from services** - Hide Subjects behind `.asObservable()` to prevent external next() calls and maintain encapsulation
- **Never mutate state directly even with EntityAdapter** - EntityAdapter creates new references; mutations bypass memoization and Redux dev tools tracking
- **Avoid action reuse across effects** - Each action should trigger a specific effect; generic actions create ambiguous effect dependencies
- **Don't store UI state (loading flags) in reducers manually** - Create separate UI state slices for loading/error flags; keep data entities separate
- **Never perform subscriptions in reducer functions** - Reducers must be synchronous pure functions; async logic belongs in effects exclusively
- **Avoid conditional service injection based on environment** - Use configuration objects injected through DI; cleaner than environment-based conditionals
- **Don't create new selector instances repeatedly** - Reuse selector references; each new instance breaks memoization and causes unnecessary recomputation