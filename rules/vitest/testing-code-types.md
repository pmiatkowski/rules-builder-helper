## Testing Different Code Types

### Unit Tests
- **Test functions in isolation** - Mock all external dependencies so tests verify only the function's logic
- **Test both success and failure paths** - Include tests for happy paths, error conditions, edge cases, and boundary conditions
- **Test pure functions thoroughly** - Pure functions should have comprehensive test coverage since they have no side effects to debug

### Component Tests
- **Use @testing-library/react or similar** - Follow testing library principles - test components based on user behavior, not implementation
- **Mount/render components in beforeEach** - Set up fresh component instances for each test to prevent state leakage
- **Test user interactions** - Test components by simulating user actions (clicks, form submissions) rather than directly calling methods
- **Avoid testing component internals** - Don't test component implementation details; test the public interface and user-visible behavior

### Integration Tests
- **Keep scope defined** - Test interactions between 2-3 related modules; broader integration tests belong in E2E category
- **Use realistic mock data** - Mock external services with realistic data structures matching actual API responses
- **Test data flow between modules** - Verify that data flows correctly between integrated components/modules

### Async/Promise Tests
- **Always await async assertions** - Never forget to `await` when using `.resolves` or `.rejects`
- **Test both resolved and rejected paths** - Include tests for successful promise resolution and rejection scenarios
- **Use fake timers for time-dependent tests** - Mock timers with `vi.useFakeTimers()` for testing delays, intervals, and timeouts