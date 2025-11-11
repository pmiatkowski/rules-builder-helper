## Actions & Reusability

- **Use `workflow_call`** trigger to create reusable workflows; enables invocation from other workflows via `uses:` keyword
- **Use composite actions** for reusable step sequences within single jobs; allows step-level composition without separate job overhead
- **Document action inputs and outputs** clearly in reusable workflows/actions; specify required inputs, defaults, and output descriptions
- **Implement input validation** in composite actions; check for required inputs and provide helpful error messages
- **Use `with:` keyword** to pass inputs to actions and reusable workflows; provides parameter-based configuration
- **Consider dedicated workflows repository** for organization-wide reusable workflows; centralizes CI/CD logic and enables versioning