## Migration and Adoption

### Gradual Adoption

- **Enable strict mode incrementally if migrating from JavaScript** — Phased type safety adoption
- **Use allowJs and checkJs to type-check JavaScript files gradually** — Mixed JS/TS codebase support
- **Start with loose configuration and tighten over time** — Progressive strictness
- **Focus on high-value areas first** — Prioritize critical code paths

### JavaScript Interop

- **Use .d.ts declaration files for JavaScript libraries without types** — Type definitions for untyped code
- **Use @types packages from DefinitelyTyped when available** — Community-maintained types
- **Consider allowing any in JS interop boundaries temporarily** — Pragmatic migration approach

### Team Practices

- **Establish team coding standards document** — Shared understanding of conventions
- **Use shared tsconfig base configurations** — Consistent compiler settings
- **Review and update standards regularly** — Evolve with best practices
- **Provide TypeScript training for team members** — Ensure team competency
