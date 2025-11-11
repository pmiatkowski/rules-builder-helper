## Workflow Triggers & Execution Control

- **Restrict workflow triggers** to specific branches and trusted sources; avoid triggering on arbitrary user inputs like `pull_request` from external forks in sensitive workflows
- **Run sensitive workflows only on trusted code** (e.g., production builds run only on merged `main` branch); never execute deployment workflows on unreviewed pull requests
- **Use `workflow_dispatch`** for manual approvals on critical operations; enables controlled execution and audit trails for deployments
- **Implement concurrency control** via the `concurrency:` keyword to prevent duplicate runs; use expressions like `group: ${{ github.workflow }}-${{ github.ref }}` to create unique groups per workflow-branch
- **Set `cancel-in-progress: true`** in concurrency blocks to automatically cancel older runs when new ones start; prevents resource waste and conflicting deployments
- **Use `fail-fast: false`** in matrix strategies for non-blocking tests; allows all test variations to complete even if one fails, providing comprehensive failure visibility
- **Set `fail-fast: true`** for blocking steps where one failure invalidates the entire matrix (e.g., linting); cancels pending jobs immediately to save CI minutes