## RxJS Operators & Pipeable Operations

### Filtering & Transformation

- **Use pipeable operators exclusively** - Always use the functional pipe API (e.g., `pipe(map(), filter())`) introduced in RxJS 5.5; never use deprecated prototype operators
- **Extract complex operator chains into variables** - Keep individual Observable definitions under ~5 operators; extract longer chains into intermediate observables for readability
- **Use map() for value transformations** - Apply data transformations inside map; use pure functions to avoid side effects and enable operator memoization
- **Use filter() for conditional emission** - Filter values based on predicates before downstream operators; prevents unnecessary processing of irrelevant data
- **Apply tap() only for side effects debugging** - Use tap() exclusively for logging/debugging; never perform state mutations or async operations (use proper effects instead)
- **Use pluck() or map() for property access** - Access nested object properties; prefer explicit typing over relying on inference

### Flattening & Concurrency

- **Use switchMap for autocomplete/search features** - switchMap cancels previous inner Observables; prevents race conditions when user input changes frequently
- **Use concatMap for sequential operations** - concatMap maintains order and waits for completion; ideal for operations that must execute sequentially (form submissions)
- **Use mergeMap for parallel independent requests** - mergeMap executes Observables concurrently without cancellation; suitable for bulk operations without ordering requirements
- **Use exhaustMap to ignore duplicate requests** - exhaustMap ignores new source emissions while an inner Observable is active; prevents accidental duplicate submissions
- **Avoid flatMap (use mergeMap instead)** - flatMap is an alias for mergeMap; use mergeMap explicitly for code clarity and consistency
- **Never nest subscribe calls** - Use map, switchMap, mergeMap, or other operators instead of nested subscriptions; prevents pyramid-of-doom patterns

### Error Handling

- **Use catchError to handle stream errors** - catchError catches errors and allows returning a replacement Observable; apply per operator where error impact is most relevant
- **Apply retry() for transient failures** - Use retry(n) before catchError to retry failed Observables n times; combine with retryWhen() for sophisticated retry logic
- **Use retryWhen() for conditional retry logic** - retryWhen accepts custom logic (e.g., exponential backoff delays); inspect error properties to decide retry behavior
- **Place catchError at appropriate pipeline depth** - Apply catch errors close to their source (HTTP calls) rather than at the top level for granular error handling
- **Use throwError() to re-throw errors** - If catchError logic determines an error should propagate, return throwError(error) to maintain stream semantics
- **Apply finalize() for cleanup code** - Use finalize() to execute cleanup logic when Observable completes or errors; ideal for resource cleanup

### Subscription Management

- **Use take(1) for single-value Observables** - Automatically complete after first emission; use for operations expected to emit once (e.g., initial data loads)
- **Use first() with predicate for conditional completion** - first() returns first value matching criteria or first value if no predicate; completes immediately after
- **Use takeUntil(notifier$) for lifecycle-based cleanup** - Most flexible approach; unsubscribe when notifier emits; works across multiple subscriptions with single pattern
- **Use timeout() to prevent hanging subscriptions** - Specify maximum wait time; throws TimeoutError if no emission within timeframe; prevents indefinite subscriptions
- **Never use unsubscribe() in service methods** - Services should return Observables; callers are responsible for unsubscription via their chosen pattern