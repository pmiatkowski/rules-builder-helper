## Testing

- **Use Vitest for unit tests** — Fast, modern test runner optimized for Vite projects; provides excellent TypeScript support and watch mode
- **Render components with React Testing Library** — Test component behavior from user perspective; query by roles, labels, text; avoid implementation details
- **Write integration tests for workflows** — Test complete user journeys (form fill → submit → confirmation); combines multiple components
- **Use Playwright for E2E testing** — Test full application in real browser; covers authentication flows, navigation, complex interactions
- **Mock external dependencies** — Mock API calls, external services, and browser APIs; use MSW (Mock Service Worker) for realistic HTTP mocking
- **Set up testing utilities** — Create custom render function extending React Testing Library with providers (Redux, Context, Router)
- **Test accessibility requirements** — Use testing-library to verify ARIA attributes, keyboard navigation, focus management
- **Avoid testing implementation details** — Don't test internal state or hooks directly; test behavior and outputs visible to users
- **Maintain test independence** — Each test should be isolated; avoid shared state between tests; use beforeEach/afterEach for setup/cleanup