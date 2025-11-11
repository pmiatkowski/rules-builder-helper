## Control Structures

### If/Else/Elseif
- **Elseif Spelling** — Use `elseif` (not `else if`) to keep control keywords as single words
- **Brace Placement** — Opening brace MUST be on the same line as the keyword — e.g., `if ($condition) {`
- **Body Enclosure** — Body MUST be enclosed in braces, even for single statements
- **Closing Brace** — Closing brace MUST be on its own line
- **Multi-line Conditions** — Conditions MAY span multiple lines; first condition MUST be on next line, conditions at line start or end consistently

### For/Foreach/While
- **Brace Placement** — Opening brace MUST be on same line as keyword
- **Body Enclosure** — Body MUST be enclosed in braces
- **Consistent Spacing** — Each keyword MUST have consistent spacing — e.g., `for ($i = 0; $i < 10; $i++)`
- **Multi-line Conditions** — Long conditions MAY be split across lines with proper indentation

### Switch/Match
- **Match Preference** — `match` expression (PHP 8+) SHOULD be preferred over `switch` when possible
- **Strict Comparison** — `match` arms use strict comparison (`===`)
- **No Fall-through** — `match` arms MUST NOT fall-through; each case returns a value
- **Exhaustive Coverage** — `match` expression MUST be exhaustive (cover all cases or have default)
- **Switch Braces** — `switch` statement body MUST be enclosed in braces