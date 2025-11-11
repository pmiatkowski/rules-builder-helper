# Error Handling & Edge Cases

## Testing Error Scenarios
- **Separate specs for paths** — Write separate specs for success and failure paths; don't combine in one test
- **Mock services to throw errors** — Use spyOn(service, 'method').and.throwError('Error message') to simulate errors
- **Test graceful handling** — Test that components handle errors gracefully (display error messages, fallback UI, etc.)

## Testing Boundary Conditions
- **Test empty/null inputs** — Test with null, undefined, '' (empty string), [] (empty array)
- **Test extreme values** — Test with maximum/minimum values for numeric properties
- **Test collection boundaries** — Test first and last elements in arrays or collections
- **Test special characters** — Test with special characters or very long strings

## Using toThrow and toThrowError
- **Wrap in arrow function** — Wrap function calls in an arrow function for toThrow(): expect(() => functionThatThrows()).toThrow()
- **Specific error types** — Use toThrowError(ErrorType) for specific error types
- **Verify error messages** — Use toThrowError(ErrorType, message) to verify both error type and message

## Forcing Test Failures
- **Use fail() function** — Use fail(message) to force a test to fail with an optional custom message
- **Unreachable code paths** — Useful for unreachable code paths that should not execute (e.g., in error callbacks that shouldn't be called)