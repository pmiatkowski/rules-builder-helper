# Code Layout and Formatting

## Indentation
- **Use 4 consecutive spaces** per indentation level (not tabs)
- Python relies on indentation for code blocks; consistency is critical
- Configure editor to insert spaces when Tab key is pressed

## Line Length
- **Limit lines to 79 characters** for code and **72 characters** for comments and docstrings
- Long lines reduce readability and can exceed display widths
- **Use implicit line continuation** within parentheses, brackets, or braces
  - Example: `result = function(arg1, arg2, arg3, arg4)`

## Blank Lines
- **Use 2 blank lines** between top-level function and class definitions
- **Use 1 blank line** between method definitions inside a class
- **Use 1 blank line** sparingly within functions to separate logical sections
- **Avoid excessive blank lines**; they reduce code density

## Whitespace Around Operators
- **Use spaces around binary operators**: `x = y + 1`, `if x > 5:`
- **No spaces around keyword argument assignments**: `function(key=value)`
- **No spaces inside brackets or parentheses**: `my_list[0]`, `function(arg)`, not `my_list[ 0 ]`
- **Add space after commas**: `[1, 2, 3]`, not `[1,2,3]`

## Imports Organization
1. **Standard library imports** (built-in modules like `os`, `sys`)
2. **Blank line**
3. **Third-party package imports** (external libraries like `numpy`, `django`)
4. **Blank line**
5. **Local application/library imports** (your project's modules)

- **Within each group, sort alphabetically**
- **Prefer absolute imports over relative imports**
- **Import entire modules**, not individual items when possible
  - Good: `import os`, then use `os.path.join()`
  - Acceptable: `from typing import Dict, List` for type hints