# Common Style Issues

## Avoid
- **Global variables**: Minimize use; pass parameters instead
- **Mutable default arguments**: `def func(items=[])` causes bugs; use `def func(items=None)`
- **Wildcard imports**: `from module import *` (unclear what's imported)
- **Bare except clauses**: `except:` catches too much; specify exception types
- **Trailing whitespace**: Clean up spaces at end of lines
- **Inconsistent capitalization**: Follow naming conventions strictly

## Python Idioms to Use
- **List comprehensions**: Preferred over loops for simple transformations
- **Context managers**: Use `with` for resource handling
- **Enumerate**: Loop with index: `for i, item in enumerate(items)` instead of range
- **Unpacking**: `a, b = values` instead of `a = values[0]; b = values[1]`
- **Ternary expressions**: `value = x if condition else y`
- **f-strings**: Modern string formatting