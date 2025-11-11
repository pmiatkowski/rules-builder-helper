## Best Practices and Standards

### Consistency & Maintenance
- **Maintain consistency across entire codebase** — choose formats and stick to them
- **Update comments when code changes** — stale comments are worse than no comments
- **Avoid TODO comments that linger** — if not actionable now, don't document it
- **Every public/exported symbol** should have JSDoc documentation
- **Every complex function** should have JSDoc even if internal

### Writing Effective Documentation
- **Write for future readers** (including yourself months later) — assume they don't know the context
- **Explain the "why" not just the "what"** — code shows what it does; comments explain why it does it
- **Explain assumptions and preconditions** — what state must be true before calling this function?
- **Document edge cases and gotchas** — unusual behaviors or performance implications
- **Use simple language** without jargon; assume reader knows TypeScript but not your codebase

### Comments for Complex Logic
- **Use comments to break down complex logic** into digestible chunks
- **Explain non-obvious algorithms or hacks** and why simpler approach wasn't used
- **Document performance considerations** if code optimizes for speed or memory at cost of clarity
- **Comment workarounds and their tickets/links** if code works around external issues
- **Never comment to compensate for bad naming** — rename the variable/function instead

### Avoiding Common Mistakes
- **Never disable linting for entire files** without documenting why in project README
- **Don't use @ignore on exported symbols** — use private/protected visibility instead
- **Avoid outdated examples** that don't match current API
- **Don't mix inline comments with code on same line** unless comment is very brief (less than 10 words)
- **Never commit commented-out code** — use version control history instead

### Integration with Tools
- **Use consistent JSDoc formatting** to enable IDE autocomplete and hover documentation
- **Enable VS Code's JSDoc syntax highlighting** for better visibility during editing
- **Configure ESLint** to validate JSDoc format matches chosen standard (JSDoc, TSDoc, etc.)
- **Run documentation generator** (TypeDoc, Compodoc, API Extractor) during CI/CD to catch documentation errors
- **Generate documentation regularly** to prevent drift between code and generated docs