## Nesting

- **Limit Nesting Depth** — Keep nesting to 2-3 levels maximum to maintain readability and avoid overly specific selectors in compiled CSS.
- **Avoid Deep DOM Chains** — Do not nest selectors that mirror deep DOM structures; this creates brittle, hard-to-maintain CSS.
- **Use Ampersand (&) for States** — Nest pseudo-classes (`:hover`, `:focus`, `:active`) and pseudo-elements (`::before`, `::after`) using the parent selector.
- **Nest for Organization** — Only nest when it logically groups related rules or reduces repetition; avoid nesting just for structural organization.
- **Separate Component Files** — Break large components into separate files when nesting becomes complex to improve maintainability.