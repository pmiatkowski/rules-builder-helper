## File Organization and Structure

- **Place tests adjacent to source code** - Store test files in the same directory as the modules/components they test (co-location pattern) to improve discoverability and maintainability
- **Use consistent file naming** - Name test files using either `[module].test.ts` or `[module].spec.ts` suffix (pick one convention and stick with it across the project)
- **Dedicate directory for end-to-end tests** - Create a separate `tests/` folder at project root for E2E, integration tests, and shared testing utilities that don't belong beside source code
- **Organize E2E tests by category** - Structure E2E test directory with subdirectories like `e2e/`, `integration/`, `unit/` to separate different testing scopes
- **Mirror source structure in test directories** - If using a centralized test directory approach, replicate the source code folder hierarchy exactly (e.g., `tests/components/` mirrors `src/components/`)
- **Group related utilities together** - Create `__mocks__/` directories at appropriate levels for storing mock implementations that are reused across multiple test files
- **Store type test files separately** - Use `.test-d.ts` or `.spec-d.ts` extension for type-checking tests and configure `typecheck.include` in Vitest config