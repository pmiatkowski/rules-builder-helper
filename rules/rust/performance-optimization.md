## Performance Optimization

### Efficiency Patterns
- **Rule** — Use iterators instead of manual loops; they're composable and often optimized by the compiler
- **Rule** — Avoid unnecessary cloning; use references or smart pointers (`Rc`, `Arc`) for shared ownership
- **Rule** — Choose appropriate data structures (prefer `Vec` over `LinkedList` for better cache performance)
- **Rule** — Use stack allocation when possible; it's faster than heap allocation
- **Rule** — Minimize global variables to reduce memory footprint and improve locality
- **Rule** — Leverage Rust's owned types and move semantics to avoid unnecessary copying

### Compilation Optimizations
- **Rule** — Profile code with tools like `cargo flamegraph` or `perf` to identify bottlenecks
- **Rule** — Focus optimization on hot paths (code executed most frequently)
- **Rule** — Enable Link-Time Optimization (LTO) in `Cargo.toml` for release builds: `[profile.release] lto = true`
- **Rule** — Use `const` and `static` for values computed at compile time
- **Rule** — Write small, pure functions amenable to inlining; the compiler may inline them automatically
- **Rule** — Disable arithmetic overflow checks in performance-critical loops when appropriate: `[profile.release] overflow-checks = false`
- **Rule** — Use const generics for compile-time specialization when type parameters are known at compile time
- **Rule** — Minimize code complexity to help the compiler optimize effectively

### Concurrency Patterns
- **Rule** — Use threads (1:1 model) for CPU-bound tasks and when order matters; avoid creating thousands of threads
- **Rule** — Use async/await and runtimes (tokio) for I/O-bound operations and highly concurrent scenarios
- **Rule** — Use thread pools or async task executors to manage concurrency efficiently
- **Rule** — Leverage parallel iterators (rayon crate) for CPU-intensive parallel computation over collections
- **Rule** — Always use `join()` or `join_all()` to wait for threads/tasks to complete before program exit
- **Rule** — Implement proper error handling in threaded/async code; don't ignore thread panics