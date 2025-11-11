## Configuration & Environment Variables

- **Create Astro configuration** — Add an `astro.config.mjs` file to configure Astro settings, integrations, and build options
- **Access environment variables** — Use `import.meta.env` to access environment variables in Astro components and utilities
- **Create environment files** — Add `.env` files at the project root to define environment variables (e.g., `.env`, `.env.local`, `.env.production`)
- **Prefix public variables** — Prefix public environment variables with `PUBLIC_` to expose them to client-side code (e.g., `PUBLIC_API_URL`)
- **Type environment variables** — Create a TypeScript `env.d.ts` file to define types for environment variables for better IDE support
- **Configure path aliases** — Set up path aliases in `tsconfig.json` for cleaner imports throughout the project
- **Export integrations** — Export integrations from `astro.config.mjs` to extend Astro's functionality (e.g., React, Vue, Tailwind CSS)
- **Use environment-specific configuration** — Implement environment-specific configuration to handle differences between development, staging, and production builds