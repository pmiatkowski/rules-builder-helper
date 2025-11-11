## Error Handling & Logging

- **Use step outputs** to capture and pass results between steps; enables conditional execution based on prior step outcomes
- **Implement conditional steps** with `if:` conditions to execute steps based on success/failure state (e.g., `if: failure()` for error cleanup)
- **Add meaningful step logs** via `run:` commands with `echo` statements; provides audit trail and debugging information
- **Use `set-output` commands** (or `$GITHUB_OUTPUT` in newer versions) to pass data between steps; enables step-to-step communication
- **Log important context information** at workflow start (branch, commit, actor); helps with debugging and audit trails
- **Implement error handling** in shell scripts via `set -e` (exit on error) and `set -o pipefail` (fail if any pipeline command fails)
- **Use proper exit codes** in scripts; allow failed commands to propagate failure status to workflow logs