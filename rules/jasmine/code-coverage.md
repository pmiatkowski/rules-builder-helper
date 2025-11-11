# Code Coverage & Completeness

## Coverage Standards
- **Aim for 70%-80% minimum** — Aim for 70%-80% code coverage as a minimum industry standard
- **Quality over quantity** — Don't treat coverage as the only metric; 100% coverage with poor-quality tests is misleading
- **Focus on critical paths** — Focus on testing critical business logic, error paths, and edge cases rather than maximizing coverage percentage

## Identifying Untested Code
- **Generate coverage reports** — Run coverage reports with ng test --code-coverage to generate HTML reports
- **Identify untested elements** — Use coverage reports to identify branches, functions, and lines not tested
- **Prioritize critical paths** — Prioritize testing untested critical paths over achieving perfect coverage