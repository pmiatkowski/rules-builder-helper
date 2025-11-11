## Debugging and Troubleshooting

- **Use UI Mode for Development** — Run `npx playwright test --ui` during development to visually debug tests step-by-step with real-time browser interaction.
- **Use Playwright Inspector** — Run `npx playwright test --debug` to launch the Inspector; step through tests and inspect DOM state, network, and logs.
- **Add Manual Pause Points** — Insert `await page.pause()` at specific locations to freeze test execution and inspect application state mid-test.
- **Use Pick Locator Feature** — Use UI Mode's Pick Locator to hover over elements and automatically generate robust locator code.
- **Use Headed Mode for Local** — Set `headless: false` locally to see the browser UI, animations, and focus states during development and debugging.
- **Enable Tracing** — Configure `trace: 'on-first-retry'` or `trace: 'retain-on-failure'` to capture browser traces for post-execution analysis.
- **Capture Screenshots on Failure** — Set `screenshot: 'only-on-failure'` to automatically capture visual state when tests fail.
- **Record Video on Failure** — Enable `video: 'retain-on-failure'` to record test execution videos for failed tests, aiding in issue reproduction.
- **Capture Console and Network Logs** — Use `page.on('console', ...)` and intercept network requests with `page.route()` to capture diagnostic information.