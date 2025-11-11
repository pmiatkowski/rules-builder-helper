## Comments & Documentation

### PHPDoc Format
- **PHPDoc Block Format** — PHPDoc blocks MUST use `/** */` format (not `/* */` or `//`)
- **Structural Element Documentation** — PHPDoc MUST precede structural elements: classes, interfaces, traits, methods, properties, constants
- **Non-structural Comments** — Non-structural comments SHOULD use `/* */` or `//`

### PHPDoc Structure
- **Brief Description** — First line SHOULD be brief description (one sentence)
- **Description Separation** — Blank line SHOULD separate description from tags
- **Common Tags** — Common tags: `@param`, `@return`, `@throws`, `@deprecated`, `@since`, `@author`
- **Parameter Documentation** — Each `@param` tag MUST include type and parameter name — e.g., `@param string $name User's name`
- **Return Documentation** — Each `@return` tag MUST include return type — e.g., `@return User|null`

### Comment Guidelines
- **Why vs What** — Inline comments SHOULD explain WHY, not WHAT (code should be self-documenting)
- **Grammar** — Comments MUST be grammatically correct
- **Code Changes** — Comments SHOULD be updated when code changes
- **PHPDoc Accuracy** — PHPDoc MUST accurately reflect the code's actual behavior and types