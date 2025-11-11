## Testing & Marble Diagrams

- **Use marble diagrams for operator testing** - TestScheduler enables virtual time control; write readable ASCII marble representations of expected stream behavior
- **Test selectors with simple value assertions** - Selectors are pure functions; test with mock state objects, assert output values without complex observable machinery
- **Use cold() for test sources** - Test cold Observables to ensure proper subscription semantics; use hot() carefully only when testing subscriptions
- **Mock effects with cold Observables** - Wrap effect return values in cold() to simulate fresh subscriptions; prevents shared-state test pollution
- **Write effects tests declaratively** - Describe expected input actions → output actions mapping; use marble helpers for readable action stream tests
- **Test error paths explicitly** - Include error cases in marble diagrams; verify catchError and retry logic with error emissions and recovery sequences