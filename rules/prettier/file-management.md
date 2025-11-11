## File Management

### Line Endings
- **endOfLine** — Specifies line ending format: `lf` (Unix/Linux standard), `crlf` (Windows), `cr` (old Mac), `auto` (detects from file); `lf` is industry standard for version control consistency; prevents git diffs caused by line ending changes across OS

### File Ending
- **Insert final newline** — Prettier automatically ensures files end with exactly one newline; this is non-configurable by design and aligns with POSIX standard; prevents git warnings and maintains POSIX compliance

### File Parsing
- **parser** — Specifies which parser to use: `typescript` (strict TypeScript parser), `babel-ts` (Babel with TypeScript support), `babel` (standard JavaScript); TypeScript parser may differ from Babel in edge cases; for cross-compatible formatting, use `babel-ts`
- **filepath** — Provides file path when using stdin; helps Prettier infer correct parser and apply file-specific overrides; essential for formatting piped content with correct language-specific rules

### Inline Formatting Control
- Use `// prettier-ignore` comment immediately before code to skip formatting for that line or block
- Use `<!-- prettier-ignore -->` for HTML/JSX blocks to preserve specific formatting
- Essential for preserving intentional code alignment in tables, ASCII art, or special formatting