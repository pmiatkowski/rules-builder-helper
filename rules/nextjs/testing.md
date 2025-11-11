## Testing

- **Framework Choice** — Choose **Vitest** for faster test execution and modern ES module support; choose **Jest** for established projects with larger communities and extensive plugins
- **TypeScript Support** — Configure test framework with proper TypeScript support: use `tsx` loader for Vitest, ensure `ts-jest` is installed for Jest
- **Component Testing** — Use **React Testing Library** for component testing; focus on testing user behavior and interactions rather than implementation details
- **End-to-End Testing** — Use **Playwright** or **Cypress** for end-to-end testing of complete user workflows across browsers
- **Test Isolation** — Implement proper test isolation: reset mocks and shared state before each test using `beforeEach()` and `afterEach()` hooks
- **External Dependencies** — Mock external dependencies (API calls, database) using `jest.mock()` or `vi.mock()` depending on test framework; never call real external services in tests
- **Server Component Testing** — Test server components by mocking their dependencies and verifying rendered output; test client components with React Testing Library
- **Parallel Execution** — Run tests in parallel using `jest --maxWorkers=50%` or Vitest's default parallel execution to speed up test suite
- **Test Organization** — Organize tests alongside source code; use `.test.ts`, `.spec.ts`, or `__tests__` directory convention consistently