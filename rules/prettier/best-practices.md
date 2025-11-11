## Best Practices

### Common Configuration Patterns

#### Standard Web Development
```
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "tabWidth": 2,
  "printWidth": 80,
  "arrowParens": "avoid",
  "endOfLine": "lf"
}
```

#### React/TypeScript Projects
```
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "tabWidth": 2,
  "printWidth": 100,
  "jsxSingleQuote": false,
  "bracketSameLine": false,
  "arrowParens": "always"
}
```

#### Enterprise Projects with Overrides
```
{
  "printWidth": 100,
  "tabWidth": 2,
  "semi": true,
  "trailingComma": "all",
  "overrides": [
    {
      "files": "*.md",
      "options": { "printWidth": 80, "proseWrap": "always" }
    },
    {
      "files": "*.json",
      "options": { "printWidth": 200 }
    }
  ]
}
```

### Philosophy & Design Principles

#### Opinionated Formatter
- Prettier makes decisions automatically to eliminate style debates
- Limited configuration options by design; most formatting is non-negotiable
- Philosophy prioritizes consistency and simplicity over customization
- Trade-off: Less flexibility but guaranteed uniform formatting across team

#### When NOT to Override Defaults
- Defaults represent community consensus and best practices
- Changing defaults often signals team disagreement on style
- Recommended: Adopt defaults and build team agreement around them
- Only override when specific project requirements mandate (e.g., compliance, legacy constraints)

### When to Use Pragmas
- Gradual adoption: use `requirePragma: true` in large, unformatted codebases
- Progressive formatting: only format files explicitly marked with `@format`
- Reduces risk of unintended changes during transition period
- Remove pragma requirement once codebase is fully formatted