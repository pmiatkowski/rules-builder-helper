## Snapshot Testing

- **Use Sparingly** — Use snapshot testing for stable output (UI components, API responses) not for frequently-changing implementation details or dynamic data
- **Review Snapshots** — Always review generated `.snap` files in code review; snapshots are part of test specification and must be intentionally verified
- **Update Intentionally** — Update snapshots only when changes are intentional; use `jest.updateSnapshot` flag (npm test -- -u) to regenerate after approved changes
- **Exclude Dynamic Data** — Do NOT snapshot timestamps, IDs, or random values; mock/normalize these before snapshotting or use inline snapshot matchers (e.g., `expect.any(String)`)
- **Small Focused Snapshots** — Snapshot only relevant parts of components, not entire DOM trees; use shallow rendering or targeted queries to keep snapshots maintainable
- **Inline Snapshots** — Prefer inline snapshots for small outputs to keep expected values visible in test code; use `toMatchInlineSnapshot()` for easier review
- **Custom Serializers** — Implement custom snapshot serializers to remove noise (styling attributes, internal IDs) and improve diff readability
- **Version Control** — Commit snapshot files to version control; treat snapshots as specification code, not generated artifacts