## Type Testing

- **Use .test-d.ts extension** - Store type tests in files ending with `.test-d.ts` or `.spec-d.ts`
- **Test type constraints** - Use `expectTypeOf()` to verify that functions accept/return correct types
- **Test generic constraints** - Verify that generic types work correctly with different type parameters
- **Use @ts-expect-error for negative cases** - Mark lines where TypeScript should error with `// @ts-expect-error` to verify type safety
- **Test type inference** - Ensure that TypeScript correctly infers types in complex scenarios (e.g., generic function returns)