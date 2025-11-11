## Testing Standards

- **Follow the Arrange-Act-Assert (AAA) pattern** - Structure tests by setting up test data and expectations (Arrange), executing code (Act), then verifying results (Assert)
- **Test the public API of components** - Focus on behavior that users or parent components care about, not private implementation details
- **Use expect.assertions() for complex control flow** - Ensure the expected number of assertions actually run in tests with try/catch blocks or async handlers
- **Mock external dependencies** - Isolate the unit under test by mocking services, HTTP calls, and child components, but import pure components directly
- **Place test files next to source files** - Keep `.spec.ts` files next to the files they test for easy identification of test coverage
- **Use Jest for testing modern Angular applications** - Jest is faster than Karma/Jasmine, runs browserless, and is widely adopted in the JavaScript ecosystem
- **Write tests that resemble actual usage** - Test user interactions and behavior, not implementation details, to ensure real-world scenario confidence