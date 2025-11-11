## Performance & Reliability

- **Use screen queries over container** — Prefer `screen.getByRole()` over `container.querySelector()` for cleaner syntax and better query discovery
- **Parallelize tests for speed** — Configure Jest to run tests in parallel with `--maxWorkers` to speed up test execution
- **Profile slow tests** — Use `jest --profile` to identify bottleneck tests and optimize heavy operations or unnecessary setup
- **Mock heavy dependencies** — Mock third-party libraries and external APIs to speed up test execution without losing coverage
- **Avoid flaky tests with proper waits** — Use `findBy` and `waitFor` instead of `setTimeout` to eliminate race conditions and timing-dependent failures