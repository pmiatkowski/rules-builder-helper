## Selectors and Specificity

- **Low Specificity** — Maintain low CSS specificity by using single class selectors and avoiding nested tag selectors.
- **Avoid ID Selectors** — Never use ID selectors (`#id`) for styling; reserve IDs for JavaScript selection and unique identifiers.
- **Avoid !important** — Minimize or eliminate use of `!important` flag as it creates override difficulties and makes debugging harder.
- **Selector Performance** — Use direct class selectors instead of complex descendants or attribute selectors for faster CSS parsing and application.
- **Single Class Strategy** — Apply styles using single class selectors; chain classes only when absolutely necessary for modifier logic.