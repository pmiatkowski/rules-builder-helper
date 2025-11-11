## Environment Configuration

- **Environment Variable Loading** — Load environment variables from files following priority order: `[target].[configuration].local.env` → `[target].[configuration].env` → `.env.local` → `.env`
- **Environment-Specific Files** — Define environment-specific files: `.env.development`, `.env.staging`, `.env.production` with appropriate configurations
- **Credential Security** — Never commit sensitive credentials; use `.local.env` files (listed in `.gitignore`) for local development
- **Environment Documentation** — Document all environment variables in a `.env.example` file with descriptions and example values for onboarding
- **Configuration Naming** — Use distinct configuration names in `project.json` to avoid conflicts between Nx configurations and tool-specific modes
- **Local Environment Files** — Use `.local.env` files for development-specific overrides that should not be committed to version control