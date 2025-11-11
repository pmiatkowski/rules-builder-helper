## Language-Specific Formatting

### JSX & HTML
- **bracketSameLine** — Places closing JSX bracket on same line as final attribute (default: false); replaces deprecated `jsxBracketSameLine`; when true, formats `<Component prop="value" />` on single line instead of breaking
- **htmlWhitespaceSensitivity** — Controls whitespace handling in HTML/JSX: `css` (respects CSS display defaults), `strict` (all whitespace significant), `ignore` (whitespace insignificant); `css` is standard for most projects and prevents unintended formatting changes

### Embedded Languages
- **embeddedLanguageFormatting** — Formats code inside template literals and embedded blocks: `auto` (default; formats when possible), `off` (skips formatting); useful for GraphQL, SQL, or other embedded DSLs within strings

### JSX Quote Independence
- JSX attributes follow separate quote rules from regular strings via `jsxSingleQuote` configuration
- HTML convention uses double quotes as standard, maintained by default `jsxSingleQuote: false`
- Independent quote control allows consistency with existing codebase conventions