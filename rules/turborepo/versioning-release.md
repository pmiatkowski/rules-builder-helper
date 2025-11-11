## Versioning & Release Management

- **Use Changesets for versioning** — Implement Changesets CLI for managing semantic versions, changelogs, and publishing across packages in the monorepo
- **Follow Conventional Commits** — Structure commit messages as `type(scope): description` (e.g., `feat(auth): add login form`) to enable automated version bumping and changelog generation
- **Define breaking changes** — Mark breaking changes in commit messages with `BREAKING CHANGE:` footer or append `!` to the type prefix (e.g., `feat!:`) to trigger major version bumps
- **Require changesets in PRs** — Use the Changesets GitHub bot to enforce changeset files in pull requests before merging to ensure version and changelog consistency
- **Automate publishing workflow** — Configure GitHub Actions with Changesets to automatically run `changeset version` and `changeset publish` to version, tag, and publish packages
- **Choose versioning strategy** — Use synchronized versioning (all packages share the same version) for tightly coupled packages, or independent versioning for loosely coupled packages