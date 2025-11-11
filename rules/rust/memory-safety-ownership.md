## Memory Safety and Ownership

### Ownership and Borrowing
- **Rule** — Understand Rust's three ownership rules: each value has one owner, borrowing creates references, ownership transfers when values are moved
- **Rule** — Design structs to own their data; pass short-living borrows as method parameters to avoid lifetime complexity
- **Rule** — Use immutable references (`&T`) by default; only use mutable references (`&mut T`) when necessary
- **Rule** — Follow borrowing rules: either multiple immutable borrows OR one exclusive mutable borrow, not both simultaneously
- **Rule** — Avoid "hidden side-channel borrows" that are stored for later use; prefer explicit short-lived borrows

### Lifetimes
- **Rule** — Annotate lifetimes explicitly when the borrow checker cannot infer them reliably
- **Rule** — Use single lifetime parameter when all references share the same lifetime (e.g., `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str`)
- **Rule** — Reduce borrow lifetimes so they don't overlap unnecessarily; this simplifies code and reduces friction with the borrow checker
- **Rule** — Longer lifetimes than necessary indicate design issues; refactor to reduce scope

### Unsafe Code
- **Rule** — Minimize use of `unsafe` blocks; only use when absolutely necessary (FFI, low-level optimization, intrinsics)
- **Rule** — Keep `unsafe` blocks as small as possible to minimize the code requiring auditing
- **Rule** — Isolate unsafe code in its own module with a safe public interface
- **Rule** — Document all preconditions, postconditions, and invariants that unsafe code relies on
- **Rule** — Use `debug_assert!` liberally before and after unsafe blocks to verify assumptions
- **Rule** — Never dereference null or dangling pointers; validate all pointer assumptions
- **Rule** — Write comprehensive tests for unsafe code, including edge cases and permutations
- **Rule** — Use runtime validation tools (MIRI, Asan, Valgrind) alongside tests to catch undefined behavior
- **Rule** — Provide clear safety annotations for unsafe APIs; document what callers must ensure
- **Rule** — Encapsulate unsafe operations behind safe abstractions to prevent misuse