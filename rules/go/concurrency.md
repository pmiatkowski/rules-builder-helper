## Concurrency

### Goroutines and Channels

- **Communicate via channels, not shared memory** — Use channels to pass data between goroutines instead of sharing memory directly; this is Go's concurrency philosophy.
- **Always close channels from the sender** — Only the sender should close a channel; close it when no more data will be sent to signal completion.
- **Never receive from a closed channel unless checking state** — Receiving from a closed channel returns zero values; use `ok` flag to detect closure (e.g., `value, ok := <-ch`).
- **Use buffered channels carefully** — Buffered channels allow sends to proceed without blocking; use them intentionally, not as a default.
- **Avoid channel deadlocks** — Ensure all sends and receives are properly matched; use tools like the race detector to find deadlocks.
- **Limit goroutine creation** — Don't spawn unbounded goroutines; use worker pools or bounded concurrency patterns to control resource usage.

### Concurrency Synchronization

- **Use `sync.WaitGroup` to wait for goroutines** — Coordinate multiple goroutines with `WaitGroup.Add()`, `WaitGroup.Done()`, and `WaitGroup.Wait()`.
- **Use `sync.Mutex` for shared state** — Protect shared data with mutexes; use `Lock()` and `Unlock()` or `defer` for guaranteed unlocking.
- **Use `context.Context` for cancellation** — Pass context through your call chain to enable graceful cancellation and timeout handling.
- **Avoid goroutine leaks** — Always ensure goroutines terminate; use `context.WithCancel()` or other signaling mechanisms to stop them when no longer needed.
- **Use `sync/atomic` for simple atomic operations** — For single values, atomic operations are faster than mutexes.

### Error Handling in Concurrent Code

- **Collect errors from goroutines** — Use error channels or `errgroup` to gather and handle errors from concurrent operations.
- **Use `golang.org/x/sync/errgroup`** — This package simplifies concurrent error handling and propagation from multiple goroutines.
- **Log goroutine panics** — Wrap goroutine calls in defer to catch panics; log them for debugging to avoid silent failures.

### Race Condition Prevention

- **Run tests with `-race` flag** — Use `go test -race ./...` to detect race conditions during testing; this should be part of your CI/CD pipeline.
- **Don't access shared variables without synchronization** — Any shared data must be protected by mutexes, channels, or atomic operations.
- **Use immutable data when possible** — Immutable data passed through channels eliminates the risk of concurrent modification.