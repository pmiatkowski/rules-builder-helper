## Async Testing

- **Return Promise** — Return promise from test to let Jest wait for resolution; omitting return causes Jest to exit before promise settles (test passes incorrectly)
- **Async/Await Syntax** — Use `async/await` in tests for cleaner code; declare test function as `async` and use `await` to resolve promises before assertions
- **Implicit Promise Return** — `async` functions implicitly return a promise, so Jest automatically waits; no explicit `return` statement needed (implied by async)
- **resolves Matcher** — Use `expect(promise).resolves.toEqual(value)` shorthand for cleaner promise assertions instead of `.then()` chaining
- **rejects Matcher** — Use `await expect(promise).rejects.toThrow()` to test rejected promises directly without manual try/catch
- **Do Not Await Outside Expect** — Never `await` promise before passing to `expect()` when testing rejections; await inside expect matcher (e.g., `await expect(promise).rejects.toThrow()`)
- **Handle Async Edge Cases** — Use `jest.useFakeTimers()` and `jest.advanceTimersByTime()` to control time-dependent async behavior without waiting real time
- **Done Callback (Avoid)** — Avoid using `done` callback pattern; modern Jest handles promises and async/await—prefer promise or async/await syntax