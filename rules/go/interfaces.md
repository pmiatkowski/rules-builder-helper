## Interfaces

### Interface Design

- **Keep interfaces small and focused** — Interfaces should define only the methods necessary for a specific behavior; typically 1-3 methods (Interface Segregation Principle).
- **Define interfaces where they're used** — Place interface definitions in the package that uses them, not the package that implements them; this reduces coupling.
- **Avoid fat interfaces** — Never create interfaces with many methods; split large interfaces into smaller, more focused ones.
- **Use single-method interfaces when possible** — Small interfaces like `io.Reader`, `io.Writer`, `fmt.Stringer` are easier to implement and more reusable.
- **Design for behavior, not implementation** — Focus on what types do (behavior), not how they do it; this encourages flexible and testable code.
- **Use interface composition** — Build complex interfaces from simpler ones using embedding (e.g., combine `Reader` and `Writer` into `ReadWriter`).
- **Don't export unnecessary interfaces** — Keep interfaces private (`interface`) unless they're part of your public API.

### Interface Implementation

- **Implement interfaces implicitly** — Go uses structural typing; any type implementing all interface methods automatically satisfies the interface (no explicit `implements` declaration).
- **Ask for interfaces, not concrete types** — Function parameters should request interfaces (e.g., `func Process(w io.Writer)` instead of `func Process(f *os.File)`).
- **Return concrete types, not interfaces** — Return specific implementations from constructors; let callers use them through interfaces if needed.
- **Avoid empty interfaces** — `interface{}` should be used sparingly; prefer specific interfaces or use generics when type flexibility is needed.