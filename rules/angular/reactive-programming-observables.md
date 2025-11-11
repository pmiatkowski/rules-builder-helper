## Reactive Programming and Observables

- **Use async pipe for observables in templates** - Handle subscriptions automatically to prevent manual subscription management errors
- **Flatten observable streams** - Use RxJS operators like `switchMap`, `mergeMap`, `concatMap`, and `exhaustMap` instead of nesting subscriptions
- **Use takeUntil with DestroyRef** - For manual subscription cleanup, combine a `Subject` that completes when the component is destroyed with `takeUntil`
- **Apply catchError and retry operators** - Use `catchError` to transform errors into valid observables and `retry` to attempt operations again with backoff strategies
- **Use RxJS strictly for events and async operations** - RxJS excels at handling asynchronous data streams, not managing application state
- **Avoid manual subscribe() calls in components** - Use the async pipe in templates or delegate observable subscriptions to services
- **Use shareReplay() operator** - When multiple subscribers need the same observable result, use `shareReplay()` to cache and reuse results
- **Combine RxJS observables with Angular signals** - Use signals for UI state that changes frequently and observables for event streams; use `toSignal()` and `toObservable()` for interoperability