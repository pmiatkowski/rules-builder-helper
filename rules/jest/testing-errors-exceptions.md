## Testing Errors & Exceptions

- **toThrow() for Error Testing** — Use `.toThrow()` to verify functions throw errors; wrap function call in arrow function callback (e.g., `expect(() => func()).toThrow()`)
- **Test Error Type** — Verify specific error types by passing error constructor to `.toThrow()` (e.g., `expect(() => func()).toThrow(TypeError)`)
- **Test Error Message** — Verify error messages using string or regex (e.g., `expect(() => func()).toThrow('invalid input')` or `expect(() => func()).toThrow(/invalid/)`)
- **Never Directly Call** — Do not call the function before passing to `.toThrow()` (e.g., wrong: `expect(func()).toThrow()`) as error will not be caught—always wrap in callback
- **Promise Rejection Testing** — Use `.rejects.toThrow()` or `.rejects.toEqual()` to test rejected promises (e.g., `await expect(promise).rejects.toThrow('error message')`)
- **Error Assertion Order** — Test specific conditions (error type, then message) to avoid false positives; a TypeError with wrong message can pass type-only assertions