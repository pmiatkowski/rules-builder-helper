## Observable Management

- **Avoid subscribing directly in component logic** - Use pipeable operators and async pipe in templates instead to delegate subscription lifecycle to Angular
- **Always unsubscribe from manual subscriptions** - Implement `OnDestroy` and use `takeUntil(destroy$)` pattern with a destroy Subject to prevent memory leaks
- **Use the destroy Subject pattern** - Create `private destroy$ = new Subject<void>()` and call `destroy$.next()` and `destroy$.complete()` in ngOnDestroy
- **Prefer async pipe over manual subscriptions** - The async pipe automatically subscribes/unsubscribes when component is destroyed and integrates with OnPush change detection
- **Never pass raw streams to component inputs** - Only pass plain data objects to presentational components; keep Observables isolated in container components
- **Do not pass Observables to services** - Pass data values only; services should not subscribe to streams from their dependencies (indicates tight coupling)
- **Use shareReplay() for multi-subscriber scenarios** - When multiple components need the same Observable data, use shareReplay(1) to avoid duplicate subscriptions
- **Apply operators to prevent race conditions** - Use switchMap for canceling previous requests, concatMap for sequential operations, mergeMap for parallel operations