## Custom Render & Test Setup

- **Create custom render function for global providers** — Define a custom render wrapper that includes all global providers (Redux, Theme, Router, etc.) and re-export it as default render
- **Use wrapper option for provider injection** — Pass providers via the `wrapper` option in render instead of wrapping components individually in each test
- **Centralize test setup in setup files** — Create `setupTests.js` file to import `@testing-library/jest-dom` and configure global test environment once
- **Co-locate test files with components** — Place test files next to components (`Component.test.tsx` next to `Component.tsx`) for easier maintenance and visibility
- **Keep test utilities in separate modules** — Store mock builders, custom renders, and helper functions in dedicated utility files to promote reuse across tests
- **Use TypeScript for custom render** — Properly type custom render function to catch invalid options at compile time and provide IDE autocomplete