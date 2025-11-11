## Functions & Methods

### Function Declaration
- **camelCase Naming** — Function names MUST use camelCase with lowercase first letter — e.g., `function getUserData()`
- **Action Verbs** — Functions SHOULD start with a verb indicating their action
- **Parameter Spacing** — Function arguments MUST NOT have space before comma, MUST have space after comma
- **Default Argument Order** — Default arguments MUST come after required arguments
- **Parameter Importance** — Arguments SHOULD be ordered from most to least important

### Function Parameters
- **Multi-line Parameters** — Long parameter lists SHOULD be split across multiple lines
- **Line Break Formatting** — Each parameter on its own line when splitting across lines
- **Indentation** — Each parameter line MUST be indented once relative to function name
- **Descriptive Defaults** — Parameter defaults SHOULD be descriptive — e.g., `$limit = 100` not `$limit = 0`

### Return Types
- **Production Return Types** — All methods in production code SHOULD have return type declarations
- **Return Type Placement** — Return type MUST come after the closing parenthesis of parameters
- **Nullable Returns** — Nullable returns use `?` prefix — e.g., `: ?string`
- **Avoid Mixed Type** — Method SHOULD NOT return `mixed` if more specific type is available