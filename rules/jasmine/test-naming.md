# Test Naming & Readability

## Descriptive Test Names
- **Use human-readable descriptions** — Use clear, human-readable descriptions in describe() and it() blocks
- **Form complete sentences** — Test names should form a complete sentence when read with parent describe() blocks
- **Hierarchical examples** — Example: describe('UserComponent', () => { describe('user deletion', () => { it('should show confirmation dialog before deleting', () => {}) }) })

## Consistent Naming Patterns
- **Use consistent verb patterns** — Use "should [expected behavior]" or "[action] should [result]" patterns
- **Avoid ambiguous names** — Avoid names like "should work" or "test case 1"; always specify what is being tested
- **Include context** — Include context in names to distinguish similar tests (e.g., "should return user data when API succeeds" vs. "should display error message when API fails")

## Hierarchy and Nesting
- **Organize from general to specific** — Organize nested describe() blocks from general to specific, creating a logical hierarchy
- **Group related tests** — Use nested blocks to group related tests and reduce repetition
- **Group by outcome** — Group success, failure, and edge case tests under descriptive parent blocks