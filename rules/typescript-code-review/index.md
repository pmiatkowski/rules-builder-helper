# TypeScript Code Review Standards

This directory contains comprehensive coding standards specifically designed for TypeScript code review processes. These rules are formulated to ensure clarity for both human reviewers and AI-based review tools, focusing on maintainability, readability, security, and industry best practices.

## Categories

- [Code Style and Formatting](code-style-formatting.md) - Standards for indentation, line length, semicolons, quotes, and general code appearance
- [Naming Conventions](naming-conventions.md) - Guidelines for variable, function, class, and type naming patterns
- [Type Safety](type-safety.md) - Rules for explicit typing, avoiding `any`, using `unknown`, and interface vs type preferences
- [Functions and Methods](functions-methods.md) - Standards for function design, parameter handling, purity, and async patterns
- [Classes and Objects](classes-objects.md) - Guidelines for class design, property visibility, composition, and immutability
- [Error Handling](error-handling.md) - Best practices for exception handling, custom errors, and assertion functions
- [Modules and Imports](modules-imports.md) - Standards for ES6 modules, import organization, and dependency management
- [Code Structure and Organization](code-structure-organization.md) - Guidelines for file organization, feature-based structure, and code placement
- [Comments and Documentation](comments-documentation.md) - Standards for when and how to write comments and JSDoc documentation
- [Testing Practices](testing-practices.md) - Guidelines for unit testing, test organization, and test isolation
- [Linting and Tooling](linting-tooling.md) - Standards for ESLint, Prettier, CI integration, and development tools
- [Security Best Practices](security-best-practices.md) - Guidelines for secure coding, input validation, and dependency management

## Purpose and Scope

These standards are specifically designed for code review scenarios and provide concise, actionable rules that can be easily applied during pull request reviews, automated code analysis, and team development workflows. They complement existing TypeScript organization and documentation standards by focusing on quality gates and review processes.

## Integration with Other Standards

These code review standards work alongside:
- [TypeScript Organization and Structure](../typescript-organization/) - For project layout and file organization patterns
- [JSDoc and TypeScript Documentation](../jsdoc-typescript/) - For detailed documentation standards
- Framework-specific standards (React, Angular, Node.js) - For framework-appropriate patterns

These rules ensure that TypeScript codebases remain maintainable, readable, and secure while conforming to established industry standards suitable for automated code review and AI-based analysis.