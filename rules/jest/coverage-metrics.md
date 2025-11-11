## Coverage & Metrics

- **Set Coverage Thresholds** — Configure `coverageThreshold` in Jest config with realistic minimums (e.g., 80% lines, 75% branches) to enforce baseline coverage
- **Global vs. Per-File Thresholds** — Set global thresholds for project baseline; set higher per-file thresholds for critical modules (e.g., 100% for security-sensitive code)
- **Coverage Metrics** — Track four metrics: statements (executable code), branches (if/else paths), functions (callable functions), lines (code lines)—all equally important
- **Avoid 100% Chase** — Do not aim for 100% coverage as sole goal; focus on coverage of critical logic, edge cases, and complex code; diminishing returns exist
- **Coverage Reports** — Run `npm test -- --coverage` to generate coverage reports; use web-based tools to visualize uncovered lines and branches
- **CI/CD Integration** — Enforce coverage thresholds in CI pipeline to prevent regressions; fail builds when coverage drops below configured minimums
- **Incremental Improvement** — Gradually increase coverage thresholds (2-5% per sprint) as codebase improves; avoid aggressive jumps causing team frustration