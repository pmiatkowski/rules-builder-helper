## Documentation and Reference Tags

### Summary and Description
- **First line should be a concise one-line summary** of what the function/class/method does—use action verbs and present tense
- **Summary should answer "what does this do?"** without implementation details
- **Additional paragraphs below summary** provide detailed explanation only if necessary; keep descriptions focused and clear
- **Avoid stating the obvious**—don't document that a function named `addNumbers` adds numbers

### Referencing Other Symbols
- **@link** — Creates clickable reference to another symbol; syntax: `{@link SymbolName}` or `{@link SymbolName | custom text}`
- **@see** — References related functions/classes/resources; syntax: `@see {SymbolName}` or `@see https://url.com`
- **Use @link for inline references** within description text to improve IDE navigation and documentation generation
- **Use @see for related symbols** that aren't directly referenced but provide context
- **Symbols must be imported or in same scope** for @link/@see to work properly in IDEs

### Deprecation & Status
- **@deprecated** — Marks symbol as deprecated; documents what should be used instead
- **Syntax**: `@deprecated Use {@link newFunction} instead` or provide alternative in description
- **IDEs display deprecation warnings** with strikethrough in autocomplete; include migration path for users
- **Never remove @deprecated tags** during refactoring—keep them visible to users on older versions

### Visibility & Access Control
- **@public** — Explicitly marks symbol as part of public API; unnecessary in most cases but useful for clarity in mixed codebases
- **@private** — Indicates internal implementation detail; prevents documentation generation for private members in some tools
- **@protected** — Used in class hierarchies to indicate method/property can be overridden by subclasses
- **@readonly** — Marks property as read-only; prevents reassignment in implementation and documentation

### Inheritance & Implementation
- **@extends** (synonym: `@augments`) — Documents class inheritance; syntax: `@extends {ParentClass}`
- **@implements** — Documents interface implementation; syntax: `@implements {InterfaceName}`
- **@override** — Marks method as overriding parent class method; helps document intentional overrides
- **@this** — Documents the context (`this` reference) within a function or method

### Version & Author Information
- **@version** — Documents version when symbol was introduced or modified; useful for tracking API changes
- **@since** — Documents which version a symbol was added to codebase/library
- **@author** — Documents who created or is responsible for symbol; rarely used in modern teams but useful for historical reference
- **@deprecated should include @since** the version in which deprecation started