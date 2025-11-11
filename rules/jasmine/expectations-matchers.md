# Expectations & Matchers

## Common Equality Matchers
- **toBe()** — Checks strict equality (===); use for primitives and object identity comparisons
- **toEqual()** — Checks deep equality; use for comparing objects, arrays, and values where identity doesn't matter
- **toBeDefined()** — Asserts that a value is defined (not undefined)
- **toBeUndefined()** — Asserts that a value is undefined
- **toBeNull()** — Asserts that a value is null
- **toBeTruthy()** — Asserts that a value is truthy (evaluates to true in a boolean context)
- **toBeFalsy()** — Asserts that a value is falsy (evaluates to false in a boolean context)

## Numeric & Comparison Matchers
- **toBeGreaterThan(value)** — Asserts a number is greater than expected value
- **toBeLessThan(value)** — Asserts a number is less than expected value
- **toBeGreaterThanOrEqual(value)** — Asserts a number is greater than or equal to expected value
- **toBeLessThanOrEqual(value)** — Asserts a number is less than or equal to expected value
- **toBeCloseTo(value, decimalPlaces)** — Asserts floating-point numbers are close within specified precision

## String & Collection Matchers
- **toContain(value)** — Asserts an array or string contains a value or substring
- **toMatch(pattern)** — Asserts a string matches a regular expression pattern
- **toHaveLength(length)** — Asserts an array or string has a specific length
- **toContainEqual(value)** — Asserts an array contains an element equal to the expected value
- **toHaveProperty(key, value)** — Asserts an object has a property with an optional expected value

## Function & Error Matchers
- **toThrow()** — Asserts that a function throws any error when executed
- **toThrowError(ErrorType)** — Asserts that a function throws a specific error type
- **toThrowError(ErrorType, message)** — Asserts that a function throws a specific error type with matching message

## Spy Call Matchers
- **toHaveBeenCalled()** — Asserts a spy function was called at least once
- **toHaveBeenCalledWith(...args)** — Asserts a spy function was called with specific arguments
- **toHaveBeenCalledTimes(count)** — Asserts a spy function was called exactly N times
- **toHaveBeenCalledBefore(otherSpy)** — Asserts one spy was called before another

## Asymmetric Matchers
- **jasmine.any(constructor)** — Matches any instance of a specific class or constructor
- **jasmine.anything()** — Matches any value except null or undefined; useful in withCalledWith() when exact value doesn't matter
- **jasmine.objectContaining(partialObject)** — Matches an object containing specified properties; ignores extra properties
- **jasmine.arrayContaining(values)** — Matches an array containing specified values; ignores extra values and order
- **jasmine.stringMatching(pattern)** — Matches a string matching a regex pattern

## Negation with not
- **Invert assertions** — Chain .not before any matcher to invert the assertion (e.g., expect(value).not.toEqual(5))

## Adding Context to Failures
- **Use withContext()** — Use .withContext(message) before an expectation to provide custom error messages
- **Improve debugging** — Clarifies what failed when assertions don't pass