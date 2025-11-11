## Project Setup & Configuration

- **Use TypeScript Configuration** — Use `next.config.ts` instead of `next.config.js` for type safety and autocomplete support of `NextConfig` type
- **Custom TypeScript Path** — Set `typescript.tsconfigPath` in `next.config.ts` if using a custom `tsconfig.json` location
- **Environment Variable Files** — Use `.env`, `.env.local`, `.env.development`, `.env.production`, and `.env.test` files to manage environment variables based on execution context; `.env.local` takes priority
- **Browser-Accessible Variables** — Prefix environment variables with `NEXT_PUBLIC_` to make them accessible in the browser; all other variables remain server-only and are replaced at build time
- **Environment Variable Composition** — Use environment variable composition with `${VARIABLE_NAME}` syntax to reference other variables within `.env*` files
- **Git Ignore Protection** — Ignore all `.env` files by default in new projects via `.gitignore` to prevent accidental credential exposure
- **External Environment Loading** — Load environment variables in external tools using `@next/env` package and `loadEnvConfig()` function if needed outside of Next.js runtime