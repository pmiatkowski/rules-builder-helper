## Development Workflow

- **Project Initialization** — Initialize new projects with `create-next-app` to scaffold project with recommended configurations and dependencies
- **Local Development** — Use `npm run dev` for local development; Turbopack is stable in development mode for faster builds
- **Production Testing** — Run `npm run build && npm run start` to test production build locally before deploying
- **Linting** — Use `npm run lint` to run ESLint and catch code quality issues before committing
- **Code Formatting** — Use `npm run format` to format code with Prettier; use `npm run format:check` to verify formatting without changes
- **Test Execution** — Use `npm test` to run unit and component tests during development; use `--watch` flag for watch mode
- **Optimal Hosting** — Deploy to Vercel for optimal Next.js hosting with automatic optimizations, Edge Runtime, and serverless functions
- **Environment Management** — Use environment variables in `.env.local` for local development; use Vercel dashboard or `.env.production` for production secrets
- **Performance Monitoring** — Monitor application performance using Vercel Analytics or Lighthouse CI in CI/CD pipeline