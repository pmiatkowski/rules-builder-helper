## Async & Promise Handling

- **Require Promise Rejection** — Use `prefer-promise-reject-errors` to ensure Promise rejections use Error objects not primitives.

- **Enforce Async Returns** — Configure `no-return-await` to avoid unnecessary `await` in function returns (returns already await the promise).

- **Flag Missing Await** — Use `require-await` to catch async functions without any `await` statements indicating wrong async declaration.

- **Prevent Race Conditions** — Enable `no-unsafe-optional-chaining` to catch potential runtime errors from optional chaining in conditionals.