## Snapshot Testing

- **Use snapshots for stable, deterministic output** - Only snapshot outputs that are consistent and deterministic; avoid snapshotting data with timestamps or random values
- **Keep snapshots focused and small** - Create snapshots for specific, isolated outputs; large snapshots become hard to review and maintain in code reviews
- **Use inline snapshots for simple cases** - Use `toMatchInlineSnapshot()` for small snapshots to keep expected values visible in the test file
- **Use file snapshots for large outputs** - Use `toMatchFileSnapshot()` for large snapshots (HTML, JSON) to keep test files readable and allow syntax highlighting
- **Review snapshot diffs carefully** - Always inspect snapshot differences before updating; never blindly regenerate snapshots without understanding the change
- **Commit snapshots to version control** - Treat snapshot files as source code; commit them to git and include them in code reviews
- **Mock non-deterministic data before snapshotting** - Mock `Date.now()`, random IDs, or other non-deterministic values so snapshots remain consistent across runs
- **Use snapshots with meaningful names** - Provide descriptive hints to snapshot matchers to make failed diffs more meaningful: `toMatchSnapshot('button-enabled')`
- **Don't use snapshots for API responses** - Avoid snapshotting complete API responses; instead, test specific fields to catch meaningful changes and avoid snapshot churn