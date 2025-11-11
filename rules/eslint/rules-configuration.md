## Rules Configuration

- **Use Error Levels** — Set rules to `"off"` (0) to disable, `"warn"` (1) for warnings without exit code change, or `"error"` (2) to fail on violations.

- **Provide Rule Options** — Pass rule options as arrays where the first element is the severity level and subsequent elements are configuration objects or values specific to that rule.

- **Enable Recommended Rules** — Include `@eslint/js.configs.recommended` in your config to enable ESLint's curated set of bug-prevention rules as a foundation.

- **Respect Rule Merging** — When multiple config objects override the same rule, later objects take precedence, allowing granular file-specific rule adjustments.

- **Never Ignore Rule Schema** — Ensure rules with options include `meta.schema` definitions; ESLint v9+ throws errors if options are passed to rules without schema validation.

- **Apply Later Objects** — When multiple config objects specify the same rule, the last one wins, enabling file-specific overrides.

- **Cascade Without Nesting** — Config objects cascade in order without deep merging, so avoid duplicate rules across multiple objects unnecessarily.

- **Override Severity Only** — A config object can override just the severity of a rule while retaining options from earlier objects.

- **Specify Full Options** — To completely change rule options, provide the full configuration including severity as an array.