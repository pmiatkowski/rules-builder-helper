## Code Formatting and Style

### Indentation and Line Width
- **Rule** — Use 4 spaces for each indentation level, never use tabs
- **Rule** — Maximum line width is 100 characters; aim for readability within this limit
- **Rule** — Use spaces around operators, parentheses, braces, colons, commas, and keywords
- **Rule** — Prefer block indent over visual indent for function calls and complex expressions to minimize diff changes and rightward drift

### Attributes and Comments
- **Rule** — Put each attribute on its own line, indented to the level of the item
- **Rule** — For attributes with argument lists, format them like function calls with proper indentation
- **Rule** — Prefer outer attributes (`#[...]`) over inner attributes (`#![...]`) where possible
- **Rule** — Blank lines separate code sections logically; use single blank lines consistently
- **Rule** — Align elements in documentation comments and parameter lists for readability

### Comments and Documentation
- **Rule** — Use single-line comments (`//`) for brief explanations and specific code lines
- **Rule** — Use multi-line comments (`/* ... */`) for longer explanations; nested block comments are supported
- **Rule** — Use doc comments with `///` (outer doc comments) and `/** ... */` (block doc comments) to document items following them
- **Rule** — Use module docs with `//!` and `/*! ... */` (inner doc comments) to document the parent item (usually module or file)
- **Rule** — Doc comments should contain valid Markdown for processing by `rustdoc`
- **Rule** — Documentation should include parameter descriptions, return values, error conditions, panic scenarios, and safety considerations
- **Rule** — Start comments with a capital letter and end with a period for complete sentences
- **Rule** — Use standardized tags (TODO, FIXME, HACK, NOTE) to mark items needing attention
- **Rule** — Focus comments on *why* code works the way it does, not *what* it does (the code shows what)
- **Rule** — Avoid obvious comments; explain non-obvious decisions and important algorithms