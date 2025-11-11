## Core Formatting

### Line Width & Breaking
- **printWidth** — Set maximum line length (default: 80 chars); Prettier wraps content when exceeded; avoid exceeding 80 columns as formatter becomes aggressive about wrapping, causing crowded lines at wider widths
- **proseWrap** — Controls how long prose text breaks: `always` (wraps to fit printWidth), `never` (keeps single line), `preserve` (maintains current wrapping); applies to markdown, HTML comments, and text-based content

### Indentation & Spacing
- **tabWidth** — Specifies spaces per indentation level (default: 2 spaces); affects nested blocks, object literals, function parameters, and conditional statements; common industry standards are 2 or 4 spaces
- **useTabs** — Determines indentation method: `false` uses spaces (default), `true` uses tab characters; when enabled, `tabWidth` only affects alignment in non-indented contexts like object padding
- **bracketSpacing** — Adds spaces inside object literal braces (default: true); formats `{ foo: bar }` instead of `{foo: bar}`; improves readability for object destructuring and spread operators

### Quote Styles
- **singleQuote** — Uses single quotes instead of double quotes (default: false); applies to string literals and string expressions; JSX attributes follow separate rules via `jsxSingleQuote`
- **jsxSingleQuote** — Controls JSX attribute quotes independently (default: false); uses double quotes in JSX even if `singleQuote` is true; aligns with HTML convention where double quotes are standard
- **quoteProps** — Determines when object keys are quoted: `as-needed` (default; only when necessary), `consistent` (all or none), `preserve` (maintains original); affects object literal formatting and readability

### Semicolons & Trailing Elements
- **semi** — Adds semicolons at statement ends (default: true); applies to variable declarations, function calls, and expressions; coordination with ESLint's comma-dangle rule is critical to prevent conflicts
- **trailingComma** — Adds trailing commas in multi-line structures: `none` (no trailing comma), `es5` (ES5-valid locations), `all` (everywhere possible); `all` requires ES2017-compatible runtime or transpilation; improves diffs and reduces git conflicts

### Arrow Functions
- **arrowParens** — Controls parentheses around single arrow function parameters: `avoid` (removes unnecessary parens), `always` (always includes parens); `avoid` creates cleaner code for simple cases but `always` aids refactoring when parameters change