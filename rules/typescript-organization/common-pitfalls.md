## Common Pitfalls to Avoid

- **Don't mix naming conventions** - pick PascalCase OR camelCase for variables, not both
- **Don't use abbreviations in file names** - spell out full words for clarity
- **Don't create generic `utils` or `helpers` folders** - organize by domain/feature instead
- **Don't export everything with barrel files** - only expose public APIs
- **Don't nest folders more than 3-4 levels** - indicates structure needs reorganization
- **Don't commit compiled output** - exclude dist/, build/, node_modules/ from git
- **Don't ignore TypeScript errors** - strict mode catches many issues early
- **Don't create deeply nested component hierarchies** - flatten structure if nesting exceeds 3 levels