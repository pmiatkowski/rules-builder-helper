## NGRX Facades & Component Integration

- **Use facades to abstract store complexity** - Facade provides single simplified API combining store dispatch/selectors; improves developer experience
- **Keep facades stateless** - Facades are wrappers only; no private state or computed properties (use selectors for derived state)
- **Expose observables not actions** - Facade methods return Observables of state or dispatch actions; components interact with data streams, not actions
- **Never subscribe in facades** - Facade methods return Observables directly; callers manage subscriptions using async pipe or takeUntil
- **Design facade methods around use cases** - Create methods matching component workflows (loadUser(), updateProfile()) not generic store operations
- **Inject Store minimally** - Only inject Store where absolutely necessary; prefer selector Observables and action dispatch through facade interface