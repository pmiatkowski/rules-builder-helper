## Selector Rules & Specificity

- **Flat Selectors** — Write flat, simple selectors whenever possible to minimize specificity issues and improve performance; deeply nested selectors reduce rendering efficiency
- **No ID Selectors** — Do not use ID selectors (`#myId`) in CSS Modules; ID selectors create high specificity and defeat the purpose of modular scoping
- **Class-only Selectors** — Avoid element selectors in the root level (e.g., `.myModule button { ... }`); always use class selectors for consistency and predictability
- **Prefer Classes** — Prefer class-based selectors over type/element selectors to maintain explicit scoping and avoid unintended style cascading to nested elements
- **Limited Pseudo-elements** — Do not use pseudo-elements (`:before`, `:after`) excessively in modular styles; reserve them for decorative content that doesn't affect semantic meaning
- **Interactive States** — Use pseudo-classes (`:hover`, `:focus`, `:active`, `:disabled`) appropriately for interactive state styling within component modules
- **Avoid Structural Selectors** — Avoid structural pseudo-selectors like `:nth-child()` and `:nth-of-type()` in CSS Modules; instead, apply specific classes to elements that require different styling