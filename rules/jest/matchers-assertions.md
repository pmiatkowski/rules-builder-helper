## Matchers & Assertions

- **toBe() for Primitives** — Use `toBe()` for primitive values (numbers, strings, booleans, null, undefined) as it uses strict equality (`Object.is()`) and is faster
- **toEqual() for Objects/Arrays** — Use `toEqual()` for comparing objects and arrays as it performs deep structural equality check regardless of reference identity
- **toStrictEqual() for Strict Comparison** — Use `toStrictEqual()` for objects when you need to verify property definitions and prototype chain in addition to values; more strict than `toEqual()`
- **Avoid Incorrect Matcher** — Never use `toBe()` with objects or arrays unless comparing same reference; never use `toEqual()` for primitive comparisons (works but semantically incorrect)
- **toBeCloseTo() for Floating-Point** — Use `toBeCloseTo()` when comparing floating-point numbers to avoid rounding errors; specify decimal places precision (e.g., `toBeCloseTo(3.14, 2)`)
- **toContain() for Arrays/Strings** — Use `toContain()` to check if array contains element or string contains substring; use `toHaveLength()` to verify array/string length explicitly
- **toMatch() for Regex/Substring** — Use `toMatch()` with regex or substring to verify string patterns (e.g., email format, URL structure)
- **Null/Undefined Checks** — Use specific matchers `toBeNull()`, `toBeUndefined()`, `toBeDefined()` instead of generic equality checks for clearer intent and error messages
- **Boolean Assertions** — Use `toBeTruthy()` and `toBeFalsy()` sparingly; prefer explicit comparisons like `toBe(true)` or `toBe(false)` for clarity
- **Custom Matchers** — Create custom matchers for domain-specific assertions (e.g., `toHaveVisibleDiscount()` for e-commerce) to improve test readability and reusability
- **Combine Matchers Strategically** — Use `.not` modifier with any matcher to invert logic (e.g., `expect(value).not.toBe(null)`)
- **Assertion Clarity** — Each assertion should clearly communicate what is being verified; avoid multiple unrelated assertions in single test when possible