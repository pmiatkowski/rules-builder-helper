## Comments and Documentation

- **Single-Line Comments** — Use `//` for developer notes and explanations; these are stripped from compiled CSS.
- **Multi-Line Comments** — Use `/* */` for comments that should appear in compiled CSS output.
- **Forced Comments** — Prefix multi-line comments with `/*!` to preserve them in minified/compressed CSS builds.
- **Documentation Comments** — Use `///` (three slashes) directly above mixins, functions, variables, and placeholders for SassDoc generation.
- **Section Headers** — Use comments with visual separators (`/* ===== SECTION ===== */`) to organize large files into logical regions.
- **Explain Non-Obvious Code** — Comment unusual or non-intuitive CSS, hacks, browser-specific workarounds, and complex logic.
- **API Documentation** — Document the public API of mixins and functions, including parameters, return values, and usage examples.
- **Avoid Over-Commenting** — Do not comment obvious code; focus on intent, rationale, and complex decision-making.