## NGRX Reducers & State Management

- **Keep reducers pure with no side effects** - Reducers are pure functions transforming state immutably; never call services, APIs, or dispatch new actions
- **Use EntityAdapter methods for collections** - Leverage adapter.addOne(), adapter.updateOne(), adapter.removeOne() instead of manual state mutations
- **Return new references for state changes** - Always return new objects/arrays; never mutate existing state (even with EntityAdapter this is handled automatically)
- **Default to initial state in reducer** - Provide default parameter value for state in reducer function to handle first reducer invocation safely
- **Organize reducer logic by action groups** - Use `on()` with action list to group related state updates; improves readability for complex reducers