## Naming Conventions & Tagging

- **Dual-Dimension Naming** — Combine scope (where library lives, ownership) with type (what library contains) for clear project identification
- **Type Prefixes** — Use standardized prefixes: `util-*` for utilities, `feature-*` for features, `ui-*` for components, `data-access-*` for data layer, `e2e-*` for end-to-end tests
- **Scope Encoding** — Encode scope in folder structure and type in library name prefix (e.g., `libs/booking/feature-booking-list`)
- **Self-Documenting Names** — Ensure project names clearly indicate functionality without requiring codebase exploration
- **Tag Dimensions** — Define exactly two tag dimensions: `scope:*` (ownership/visibility) and `type:*` (functionality category)
- **Mandatory Tagging** — Apply both scope and type tags to every project to enable effective boundary enforcement
- **Tag Management** — Keep tag set small and manageable (fewer than 10 total tags) to maintain clarity
- **Scope Tag Usage** — Use scope tags to define ownership and enable PR code review assignment
- **Type Tag Usage** — Use type tags to define dependency constraints and architectural boundaries