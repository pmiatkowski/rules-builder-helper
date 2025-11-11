## Performance & Memory Management

- **Implement OnPush change detection in smart components** - Combined with async pipe, prevents unnecessary change detection cycles on external events
- **Unsubscribe from Observables on component destroy** - Missing unsubscription causes memory leaks; use takeUntil or async pipe without exception
- **Use share() or shareReplay() for multi-subscriber HTTP** - HTTP Observables are cold; each subscription triggers new request; use share operators to multicast
- **Avoid synchronous stream operators in loops** - Don't create/subscribe to Observables in loops; use array operators or higher-order mapping instead
- **Implement pagination for large collections** - Don't load entire datasets into state; use limit/offset patterns with server-side pagination
- **Monitor subscription counts with Redux DevTools** - DevTools shows active subscriptions; excessive counts indicate potential leaks or architectural issues
- **Use trackBy in *ngFor with async arrays** - trackBy prevents DOM thrashing when data updates; essential for performant lists with async data