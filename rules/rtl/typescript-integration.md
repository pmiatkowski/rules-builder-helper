## TypeScript Integration

- **Type custom render function properly** — Define return types and option types for custom render to catch errors at compile time
- **Use RenderOptions type from library** — Extend `RenderOptions` type from `@testing-library/react` when creating custom render with TypeScript
- **Type test data builders** — Create typed mock builders and factories to ensure test data matches component prop types
- **Use proper jest.Mock typing** — Type mocked functions as `jest.Mock<ReturnType, ArgsType>` for accurate type checking in assertions