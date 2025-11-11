## Variables & Environment Configuration

- **Define workflow-level environment variables** in `env:` block to make them available to all jobs and steps; use for non-sensitive configuration
- **Use `${{ github.* }}` context** for built-in GitHub variables like `github.repository`, `github.actor`, `github.sha`, `github.ref`; provides immutable workflow metadata
- **Implement hierarchical variable scopes**: workflow-level (available everywhere), job-level (job and child steps only), step-level (single step only); scope variables to minimize side effects
- **Use GitHub repository variables** for environment-specific config (stored in Settings); separate runtime configuration from workflow code
- **Use GitHub secrets** for sensitive data (API keys, tokens, credentials); GitHub automatically redacts secrets in logs
- **Avoid hardcoding secrets** in workflow files or logs; use secrets via `${{ secrets.SECRET_NAME }}` or environment variable binding
- **Create fallback patterns** for optional variables using `||` operator (e.g., `${{ env.VAR || 'default-value' }}`); prevents workflow failure when variables aren't set
- **Use consistent naming conventions** for variables: prefix with domain (`AWS_`, `DOCKER_`, `BUILD_`), separate words with underscores, use UPPERCASE for constants
- **Set environment variables conditionally** in early helper jobs, then pass results as outputs; centralizes complex logic and enables reuse across steps