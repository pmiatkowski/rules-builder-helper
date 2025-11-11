## Performance & Optimization

- **Keep individual actions minimal** to reduce setup and execution overhead; complex actions consume build minutes even if not needed
- **Enable Dependabot updates** for GitHub Actions to receive automated PRs for action updates; streamlines dependency management
- **Review and merge Dependabot PRs** periodically to use non-vulnerable action versions; automates security patching
- **Use `timeout-minutes`** at workflow or job level to prevent hanging workflows; set reasonable limits based on expected execution time
- **Parallelize independent jobs** via matrix strategy; reduces overall workflow duration by running tests concurrently
- **Implement branch protection rules** requiring workflow success; ensures all code changes pass CI before merge
- **Monitor cache hit rates** and adjust cache keys accordingly; identifies opportunities to improve workflow performance
- **Limit artifact retention** to reduce storage costs; set `retention-days` on artifact uploads to auto-delete old builds