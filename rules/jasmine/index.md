# Jasmine Testing Rules

This directory contains comprehensive coding rules and best practices for using Jasmine with Angular applications.

## Core Testing Patterns

- [Test Structure & Organization](./test-structure.md) — Guidelines for organizing test suites and specs
- [Test Lifecycle & Setup](./test-lifecycle.md) — Setup and teardown patterns with beforeEach/afterEach
- [Arrange-Act-Assert Pattern](./aaa-pattern.md) — Structuring test logic with AAA methodology

## Angular Testing Infrastructure

- [TestBed Configuration](./testbed-configuration.md) — Setting up TestBed for component testing
- [Component Testing](./component-testing.md) — Testing Angular components and their interactions
- [Service Testing](./service-testing.md) — Testing services, HTTP calls, and observables
- [Change Detection](./change-detection.md) — Managing Angular's change detection in tests

## Mocking and Assertions

- [Mocking & Spying](./mocking-spying.md) — Creating and configuring spies and mock objects
- [Expectations & Matchers](./expectations-matchers.md) — Using Jasmine's assertion API effectively

## Advanced Testing Patterns

- [Asynchronous Testing](./asynchronous-testing.md) — Testing async code with fakeAsync, async/await, and observables
- [Error Handling & Edge Cases](./error-handling.md) — Testing error scenarios and boundary conditions

## Code Organization and Quality

- [Test Naming & Readability](./test-naming.md) — Writing clear, descriptive test names and documentation
- [Code Coverage & Completeness](./code-coverage.md) — Ensuring comprehensive test coverage
- [Spec File Organization](./spec-file-organization.md) — Structuring spec files and maintaining test hygiene

## Best Practices

- [DRY Principle & Reusability](./dry-principle.md) — Avoiding test duplication and creating reusable test utilities
- [Testing Best Practices](./best-practices.md) — General guidelines for maintainable, effective tests