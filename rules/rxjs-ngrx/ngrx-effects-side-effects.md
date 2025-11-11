## NGRX Effects & Side Effects

- **Use Effects exclusively for side effects** - Effects handle API calls, navigation, timers; never put async logic in reducers or selectors
- **Name effects descriptively with action triggers** - Effect name should indicate trigger action (e.g., `loadUsers$ = this.actions$.pipe(ofType(loadUsers)...)`)
- **Dispatch result actions from effects** - Each effect maps input actions to result actions (success/failure); never return undefined or side-effect-only Observables
- **Use concatMap for sequential operations** - Enforce operation ordering in effects (default behavior); use switchMap only when cancellation is intentional
- **Handle errors within effects** - Wrap effect logic in catchError to emit failure actions; prevents effect stream termination and maintains error visibility
- **Never subscribe in effects** - Use pipeable operators and Observable composition; effects framework handles subscriptions automatically