# List Comprehensions and Iterables

## When to Use List Comprehensions
- **Use for simple transformations or filtering** of lists
  - Good: `squares = [x**2 for x in numbers]`
  - Good: `evens = [x for x in numbers if x % 2 == 0]`
- **Prefer over map() and filter() for readability**

## Comprehension Types
- **List comprehensions**: `[expr for item in iterable if condition]`
- **Dictionary comprehensions**: `{key: value for item in iterable}`
- **Set comprehensions**: `{expr for item in iterable}`
- **Generator expressions**: `(expr for item in iterable)` for memory efficiency

## Comprehension Best Practices
- **Avoid nested comprehensions**; they reduce readability
- **Keep comprehensions on one line if possible**; split complex ones
- **If comprehension becomes too complex, use regular loops for clarity**
- **Use generator expressions for large datasets to save memory**