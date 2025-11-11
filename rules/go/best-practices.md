## General Best Practices

- **Write simple, clear code** — Go values simplicity; write code that is easy to understand and maintain, even if slightly longer.
- **Avoid premature optimization** — Write correct, readable code first; optimize only after profiling identifies bottlenecks.
- **Make packages independently usable** — Design packages so they're useful on their own; avoid tight coupling between packages.
- **Prefer explicit over implicit** — Go syntax favors clarity; avoid clever tricks; write code that is obvious to readers.
- **Fail fast and loudly** — Detect errors early and report them clearly; use assertions and early returns for problem discovery.
- **Keep backward compatibility** — Once public APIs are released, maintain compatibility; add new functionality without breaking existing clients.
- **Document public contracts** — Clearly specify what functions require, what they guarantee, and what can fail; users depend on this contract.