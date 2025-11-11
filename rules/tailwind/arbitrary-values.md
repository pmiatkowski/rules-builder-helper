## Arbitrary Values

- **Bracket Notation Syntax** — Use square brackets `[value]` for one-off custom values not in the design system. Example: `w-[123px]`, `text-[#ff6b35]`. This generates classes on-the-fly while maintaining Tailwind's benefits.

- **Whitespace Handling** — Remove whitespaces from arbitrary class names or replace them with underscores for readability. Example: `content-['add_more']` not `content-['add more']`. Escape underscores if needed: `content-['add\_more']`.

- **Type Prefixes for Complex Selectors** — Use type prefixes in arbitrary values to disambiguate CSS properties: `color:`, `length:`, `size:`. Example: `bg-[color:#ff0000]` for background color vs. `bg-[length:20px]` for background-size.

- **Arbitrary Values with Modifiers** — Combine arbitrary values with responsive and state modifiers for powerful, specific styling. Example: `hover:w-[200px] md:w-[400px] lg:h-[600px]` applies multiple constraints across interactions and breakpoints.

- **Limit Arbitrary Value Usage** — Use arbitrary values sparingly for truly unique cases; excessive use indicates missing design tokens or theme customization. Regular review of arbitrary values should inform future config extensions.