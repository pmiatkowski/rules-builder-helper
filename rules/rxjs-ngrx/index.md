# RxJS & NGRX Coding Standards

This directory contains comprehensive coding standards and best practices for RxJS reactive programming and NGRX state management in Angular applications. These rules build upon basic reactive patterns covered in the Angular section and provide advanced patterns for complex application state management.

## RxJS Reactive Programming

- [Observable Management](observable-management.md) - Subscription patterns, async pipe usage, and memory leak prevention
- [Subject Usage & Lifecycles](subject-usage-lifecycles.md) - Subject types, proper usage patterns, and lifecycle management
- [RxJS Operators & Pipeable Operations](rxjs-operators.md) - Comprehensive guide to RxJS operators organized by function

## NGRX State Management

- [Data Normalization & State Structure](data-normalization-state-structure.md) - State design patterns and data normalization techniques
- [NGRX Actions Design & Hygiene](ngrx-actions-design.md) - Action naming conventions, payload design, and organization patterns
- [NGRX Reducers & State Management](ngrx-reducers-state-management.md) - Pure reducer patterns and immutable state updates
- [NGRX Effects & Side Effects](ngrx-effects-side-effects.md) - Side effect handling and async operation patterns
- [NGRX Selectors & State Queries](ngrx-selectors-state-queries.md) - Memoized selectors and efficient state queries
- [NGRX Facades & Component Integration](ngrx-facades-component-integration.md) - Facade patterns and component integration strategies

## Development Practices

- [TypeScript Integration](typescript-integration.md) - Type safety patterns and TypeScript best practices
- [File Organization & Naming](file-organization-naming.md) - Project structure and naming conventions
- [Testing & Marble Diagrams](testing-marble-diagrams.md) - Testing patterns for RxJS and NGRX
- [Performance & Memory Management](performance-memory-management.md) - Optimization techniques and memory leak prevention
- [Common Anti-Patterns to Avoid](common-anti-patterns.md) - Frequently encountered mistakes and how to avoid them

These standards are designed to help developers build maintainable, performant, and scalable reactive applications using RxJS and NGRX. They complement the basic reactive programming patterns in the Angular section and provide comprehensive guidance for enterprise-grade state management.