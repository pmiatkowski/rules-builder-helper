## Colors and Values

- **Use Hex, RGB, or HSL** — Prefer hex notation (`#000`) or RGB/HSL for colors; use RGB for transparency needs with `rgba()`.
- **Add Space After Commas** — In RGB and HSL notation, add single space after commas (e.g., `rgba(0, 0, 0, 0.1)`) with no spaces inside parentheses.
- **Leading Zeros** — Include leading zeros for decimal values (e.g., `0.5` not `.5`) for clarity and consistency.
- **Limit Decimal Places** — Restrict decimal places to three or fewer for values like opacity (e.g., `0.125` not `0.1250000`).
- **Zero Units** — Omit units for zero-length values (e.g., `margin: 0` not `margin: 0px`) but specify units for zero-duration times (e.g., `transition: 0s`).
- **Fallback Values** — Always provide fallback values for newer CSS features to ensure browser compatibility (e.g., `background-color: #000; background-image: linear-gradient(...)`).