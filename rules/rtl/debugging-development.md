## Debugging & Development

- **Use `screen.debug()` during development** — Call `screen.debug()` to print the current DOM to console for inspecting rendered output during test failures
- **Use snapshot testing selectively** — Snapshots help debug large rendered outputs; update snapshots only when changes are intentional, never blindly
- **Use Testing Playground** — Leverage the Testing Playground utility to visually inspect rendered components and get correct query suggestions
- **Check accessible roles in debug output** — Test failures show available accessible roles; use this information to write better `getByRole` queries
- **Enable verbose query logging** — React Testing Library logs available queries when elements aren't found; read these logs to identify correct query methods