## String Literals and Interpolation

- **Quotation Style** — Use single quotes for strings (e.g., `@import 'variables';`) and quote `url()` and `@import()` contents consistently.
- **Interpolation Syntax** — Use `#{}` for dynamic selector or property names and string insertion (e.g., `.button-#{$name}`, `background: url('#{$path}/image.png')`).
- **Avoid Over-Interpolation** — Do not use interpolation when plain variables or direct values provide the same result without confusion.
- **Prevent String Conversion** — Be careful with interpolation to avoid accidentally converting numbers to strings or breaking CSS syntax.