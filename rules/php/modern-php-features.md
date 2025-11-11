## Type System & Modern PHP Features

### Nullsafe Operator (PHP 8.0+)
- **Nullsafe Usage** — Nullsafe operator `?->` SHOULD be used to safely access properties/methods on potentially null objects
- **Chain Pattern** — Pattern: `$user?->getProfile()?->getName()` returns null if any step is null
- **Eliminate Nested Checks** — Eliminates nested null checks

### Match Expression (PHP 8.0+)
- **Match Preference** — `match` SHOULD be preferred over `switch` for new code
- **Strict Comparison** — `match` performs strict comparison (`===`)
- **Exhaustive Requirement** — `match` MUST be exhaustive - all cases must be covered or have default
- **Expression Pattern** — Pattern: `$result = match($value) { 1 => 'one', 2 => 'two', default => 'other' }`

### Union Types (PHP 8.0+)
- **Union Type Usage** — Union types SHOULD be used when value can be multiple types — e.g., `int|float|string`
- **Avoid Mixed** — Avoid overuse of `mixed` type; use union types for clarity
- **Function Pattern** — Pattern: `function process(User|Admin $entity): void`

### Named Arguments (PHP 8.0+)
- **Named Argument Usage** — Named arguments MAY be used for clarity in function calls
- **Function Call Pattern** — Pattern: `function(name: 'John', age: 30)`
- **Optional Parameters** — Useful when function has many optional parameters