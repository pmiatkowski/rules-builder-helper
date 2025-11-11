## Workflow Structure & Organization

- **Store all workflow files** in `.github/workflows/` directory as YAML files with `.yml` or `.yaml` extension; this ensures GitHub recognizes and executes them automatically
- **Define three mandatory components** in every workflow: `on:` (triggers), `jobs:` (tasks), and `runs-on:` (environment); these form the foundational structure that answers when, what, and where to run
- **Use descriptive workflow names** via the `name:` field at the top of the workflow file to make workflows easily identifiable in GitHub's Actions UI
- **Organize large workflows** into reusable workflows (for entire CI/CD pipelines) or composite actions (for step-level reusability) to reduce duplication and enable centralized maintenance