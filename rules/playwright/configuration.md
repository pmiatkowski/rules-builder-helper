## Configuration and Setup

- **Centralize Configuration** — All configuration must be centralized in `playwright.config.ts` or `playwright.config.js`; avoid inline configuration.
- **Set Appropriate Timeouts** — Configure global timeout (`timeout: 30000` ms by default) and assertion timeout (`expect.timeout: 5000` ms by default).
- **Configure Test Directory** — Explicitly set `testDir` to specify where test files are located; use glob patterns for test discovery filtering.
- **Use Project-Based Testing** — Use `projects` to define multi-browser testing (Chromium, Firefox, WebKit) and run tests across all supported browsers.
- **Set Base URL Configuration** — Set `baseURL` in config to enable relative URLs in tests: `await page.goto('/')` instead of full URLs.
- **Configure Reporters Appropriately** — Configure appropriate reporters for CI and local runs (HTML for analysis, JSON for processing, JUnit for CI tools).
- **Use Headless Mode for CI** — Enable `headless: true` in CI environments; use `headless: false` locally for visual debugging.
- **Enable Parallel Execution** — Enable `fullyParallel: true` or configure at project level to leverage parallelization for faster test execution.