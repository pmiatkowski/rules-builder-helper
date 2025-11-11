# Testing

## Unit Testing
- **Test service functions** — Write unit tests for service functions, utilities, and business logic
- **Mock Supabase client** — Mock Supabase client for isolated testing; avoid real database queries in unit tests
- **Aim for high coverage** — Use high code coverage targets (aim for 80%+) to catch regressions

## Integration Testing
- **Test with local Supabase** — Test integration between application and Supabase using a local Supabase instance
- **Test RLS policies** — Test RLS policies by creating queries as different authenticated users
- **Verify error handling** — Verify error handling by testing both success and failure paths

## End-to-End Testing
- **Test critical user flows** — Write E2E tests for critical user flows (sign-up, login, data operations)
- **Use automation tools** — Use tools like Playwright or Cypress for automated E2E testing
- **Test with staging environment** — Test with a staging Supabase environment that mirrors production