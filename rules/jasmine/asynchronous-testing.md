# Asynchronous Testing

## fakeAsync and tick
- **Wrap with fakeAsync()** — Wrap test function with fakeAsync() to enable testing time-dependent code synchronously
- **Advance time with tick()** — Use tick(milliseconds) to advance the fake timer by the specified duration
- **Flush pending timers** — Use flush() to fast-forward time until all pending timers are exhausted
- **Predictable async operations** — Useful for predictable operations like setTimeout() and setInterval()

## async/await Syntax
- **Use async keyword** — Use async to wrap test functions containing async operations and promises
- **Pause execution with await** — Use await within async tests to pause execution until promises resolve
- **Automatic resolution** — Automatically handles promise resolution and marks test complete when function returns
- **Readable syntax** — More readable than callback-based patterns for modern promise/async code

## waitForAsync
- **Use for Angular change detection** — Use waitForAsync() for tests involving Angular's change detection and async pipes
- **Handle change detection cycles** — Properly handles change detection cycles when testing observable-based templates
- **Suitable for async pipes** — Good for testing components with async pipes or services returning observables

## Testing Observables with fakeAsync
- **Test observables synchronously** — Use fakeAsync() with .subscribe() to test observable emissions synchronously
- **Trigger emissions with tick()** — Call tick() to advance time and trigger emissions from observables with delay operators
- **Combine with change detection** — Combine tick() with fixture.detectChanges() to trigger change detection after emissions

## Testing Promises
- **Return promises** — Return the promise from the it() function to let Jasmine handle resolution
- **Use async/await** — Use async/await for cleaner syntax when testing multiple promise chains
- **Verify both paths** — Always verify both success and error paths with separate assertions

## Testing Observable/Promise Edge Cases
- **Separate specs for outcomes** — Test successful outcomes, error states, and timeout scenarios in separate specs
- **Use done() callback sparingly** — Use done() callback or modern promise returns only when necessary to verify subscription callbacks
- **Mock for predictability** — Mock observables with of() or throwError() from RxJS for predictable test execution