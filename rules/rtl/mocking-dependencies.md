## Mocking & Dependency Injection

- **Mock external dependencies, not component internals** — Mock API calls, external libraries, and services; avoid mocking internal state or hooks
- **Use `jest.mock()` for module-level mocking** — Apply `jest.mock()` before imports for entire modules to mock all usages across tests
- **Use `jest.spyOn()` for selective mocking** — Apply `jest.spyOn()` when you need to mock specific functions while keeping other implementations intact
- **Mock implementations realistically** — Mock functions should return data in the same format as real implementations to catch integration bugs
- **Reset mocks between tests** — Call `jest.clearAllMocks()` or `jest.resetAllMocks()` in `afterEach` to prevent mock state bleeding between tests
- **Create wrapper components for providers** — Use custom render with `wrapper` option to inject global contexts, Redux stores, and theme providers without duplicating setup code
- **Use factory pattern for complex mock builders** — Create chainable mock builders for test data to reduce duplication and improve test readability