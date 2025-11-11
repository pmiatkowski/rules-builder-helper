## Mixins and Functions

- **Distinguish Mixins from Functions** — Use mixins to return complete CSS declaration blocks; use functions to return single values only.
- **Mixin Naming** — Prefix mixin names to clarify purpose (e.g., `@mixin button-styles`, `@mixin bp-media-query`).
- **Function Purpose** — Create functions for calculations, color manipulations, and value transformations that return simple CSS values.
- **Reusable Logic** — Extract repeated code patterns into mixins or functions to eliminate duplication and ensure consistency.
- **Parameter Documentation** — Comment mixin and function parameters, especially when parameters have specific value ranges or types.
- **Avoid Redundant Mixins** — Do not create mixins for trivial one-line declarations; use variables or direct values instead.