## Subject Usage & Lifecycles

- **Expose Subjects through Observables only** - Never expose Subject instances directly; use `.asObservable()` to hide the Subject interface and prevent external emissions
- **Use Subject for event notifications** - Subjects are ideal for event buses, but only internally within services; never inject Subjects into multiple components
- **Use BehaviorSubject for state representation** - BehaviorSubject requires an initial value and replays the latest value to new subscribers; ideal for current state or user data
- **Use ReplaySubject for command history** - ReplaySubject buffers a configurable number of past values; useful for replay-on-demand scenarios but use sparingly to avoid memory issues
- **Avoid AsyncSubject in most cases** - AsyncSubject only emits the last value on completion; rarely needed and confusing in reactive flows
- **Never create Subjects for one-time operations** - Use `of()`, `from()`, or specific operators instead; Subjects should represent streams with multiple emissions