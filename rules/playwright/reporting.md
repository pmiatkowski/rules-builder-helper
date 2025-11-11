## Reporting and Artifacts

- **Configure Multiple Reporters** — Configure multiple reporters for different purposes: HTML for visual analysis, JSON for data processing, JUnit for CI integration.
- **Use HTML Reporter** — Default reporter for human analysis; provides interactive views, screenshots, videos, and trace inspection.
- **Use JSON Reporter** — Use for programmatic analysis and integration with custom dashboards or test management systems.
- **Use JUnit Reporter** — Essential for CI/CD pipeline integration with Jenkins, Azure DevOps, GitLab; includes test metadata and failure details.
- **Manage Artifacts** — Store and manage screenshots, videos, and traces in `outputDir` specified in config; implement cleanup strategies for large test suites.
- **Use Screenshot Strategy** — Use `screenshot: 'only-on-failure'` to avoid storage bloat while preserving diagnostic information for failed tests.
- **Use Video Strategy** — Use `video: 'retain-on-failure'` for bandwidth efficiency; only failing tests are recorded unless specified otherwise.
- **Generate Trace Files** — Generate trace files (`.zip`) for comprehensive execution analysis; use Trace Viewer (`npx playwright show-trace`) for post-execution debugging.