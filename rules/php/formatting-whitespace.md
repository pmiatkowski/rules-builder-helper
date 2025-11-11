## Formatting & Whitespace

### Line Length
- **Soft Limit** — Soft limit on line length MUST be 120 characters
- **Readability Preference** — Lines SHOULD NOT exceed 80 characters for better readability
- **Exception for URLs** — Lines with URLs or other non-breakable content MAY exceed the limit

### Indentation & Spacing
- **Indentation Size** — Indentation MUST use 4 spaces (not tabs)
- **Operator Spacing** — Operators (arithmetic, comparison, assignment, bitwise, logical, string) MUST have one space before AND after — e.g., `$x = 5 + 3;`, `if ($a === $b)`
- **Type Casting Spacing** — Type casting operators MUST NOT have spaces inside parentheses — e.g., `(int) $input`, `(array) $data`
- **Unary Operator Attachment** — Unary operators (++, --, !) MUST be attached directly to the variable — e.g., `$index++`, `--$counter`, `!$isValid`
- **Concatenation Spacing** — Concatenation period (.) MUST have one space before AND after — e.g., `echo 'Hello ' . $name;`

### Blank Lines
- **Logical Block Separation** — Single blank lines SHOULD separate logical blocks of code
- **Brace Content** — No blank lines between opening/closing braces and content
- **Return Statement Spacing** — One blank line SHOULD precede return statements inside methods
- **Method Separation** — One blank line MUST separate method definitions from each other

### Keywords & Literals
- **Lowercase Keywords** — Keywords MUST be lowercase — e.g., `true`, `false`, `null`, `array`, `return`, `if`, `else`, `elseif`, `for`, `foreach`
- **Single Quote Preference** — String literals SHOULD use single quotes unless variable interpolation is needed
- **Double Quote Usage** — String literals with variable interpolation MAY use double quotes or heredoc syntax