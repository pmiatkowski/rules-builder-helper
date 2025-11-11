## Security & Permissions

- **Set read-only default permissions** at repository or organization level; configure `contents: read` and `packages: read` as baseline, then explicitly add only required permissions per workflow
- **Pin all third-party actions** to full-length commit SHA instead of version tags (e.g., `uses: actions/checkout@abc123def456...`); this prevents supply-chain attacks even if action repository is compromised
- **Trust only verified actions** from GitHub and marketplace-verified creators; review unknown third-party actions before use or fork them for local control
- **Use OIDC (OpenID Connect)** instead of hardcoded secrets for cloud provider authentication; configure one-time setup with AWS, Azure, GCP, or HashiCorp to create credentialless workflows
- **Use environment secrets with mandatory reviews** for sensitive credentials; enforce approval workflows so secrets cannot be accessed without authorized reviewer sign-off
- **Avoid inline scripts** wherever possible; prefer established GitHub Actions instead, as they undergo security review and follow secure coding practices
- **Never use structured data** (JSON, XML, YAML blobs) as secret values; GitHub's redaction mechanism cannot reliably mask complex data structures in logs