## Function & Method Guidelines

- **Enforce Return Types** — Use `array-callback-return` and `consistent-return` to ensure functions consistently return or omit return values.

- **Validate Parameters** — Configure `no-param-reassign` with `props: false` option to prevent accidental parameter mutation in functions.

- **Limit Complexity** — Use `complexity` rule to enforce maximum cyclomatic complexity (typically set to 10-15) preventing overly complex functions.

- **Control Max Length** — Configure `max-len` with `code: 100` to enforce line length limits improving code readability.

- **Limit Function Depth** — Use `max-nested-callbacks` to prevent excessive callback nesting (typically limit to 2-3 levels).

- **Require Default Parameters Last** — Enable `default-param-last` to ensure parameters with defaults appear after required parameters.