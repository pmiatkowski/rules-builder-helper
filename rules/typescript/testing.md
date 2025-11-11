## Testing

### Unit Testing

- **Write unit tests for all business logic** — Ensure code correctness
- **Follow Arrange-Act-Assert (AAA) pattern** — Structure tests clearly
- **Keep tests focused and independent** — Each test validates one thing
- **Use descriptive test names that explain what is being tested** — Self-documenting tests
- **Mock external dependencies in unit tests** — Isolate unit under test

### Type Testing

- **Test type inference with conditional type checks** — Verify types work as expected
- **Verify generic constraints work as expected** — Test generic type behavior
- **Test discriminated unions cover all cases** — Exhaustive union testing
- **Use type-level unit tests for complex type utilities** — Libraries like ts-expect or tsd

### Test Organization

- **Colocate tests with source files or in parallel test directory** — Easy to find tests
- **Group related tests with describe blocks** — Organize test suites
- **Use beforeEach/afterEach for test setup and cleanup** — Consistent test state
- **Keep test files focused on testing single module/class** — One module per test file
