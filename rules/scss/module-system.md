## Module System (@use and @forward)

- **Migrate from @import** — Replace deprecated `@import` with `@use` for better encapsulation, namespacing, and predictable load behavior.
- **@use Namespace** — Load modules with `@use` and access their members via namespace (e.g., `@use 'abstracts/variables' as vars;` then `vars.$primary-color`).
- **@use as \*** — Sparingly use `@use ... as *` only for abstracts (variables, functions, mixins) to avoid namespace pollution in component files.
- **@forward for Entry Points** — Use `@forward` in index files to expose module members to downstream stylesheets (e.g., `@forward 'variables'; @forward 'mixins';`).
- **Forward Before Use** — When both `@forward` and `@use` are needed for the same module, place `@forward` first to allow configuration.
- **Explicit Dependencies** — Document module dependencies and required imports to clarify relationships between files.
- **Namespace Consistency** — Choose clear, consistent namespace aliases and document them in the project styleguide for team alignment.