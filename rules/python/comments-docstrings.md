# Comments and Docstrings

## Comments (Inline)
- **Start with # followed by a single space**: `# This is a comment`
- **Use block comments** for explaining algorithm or logic blocks
- **Use inline comments sparingly**; prefer self-explanatory code
- **Keep comments up-to-date** when code changes
- **Avoid obvious comments**: `count = 0  # Initialize count` is redundant

## Docstrings (PEP 257)
- **Use triple double quotes** `"""` for all docstrings, even one-liners
- **Write docstrings for all public modules, functions, classes, and methods**

### One-Line Docstring Format
- **Single line ending with period**
- **Use imperative mood** (command form): "Return the sum" not "Returns the sum"
- **Example**: `"""Calculate and return the total price."""`

### Multi-Line Docstring Format
- **Summary line** on first line, ending with period
- **Blank line** after summary
- **Detailed description** follows
- **Include parameters, return values, and raised exceptions**

### Function/Method Docstring Example
```
"""Calculate the average of a list of numbers.

Args:
    numbers (list): A list of numeric values.
    decimals (int, optional): Decimal places to round. Defaults to 2.

Returns:
    float: The calculated average rounded to specified decimals.

Raises:
    ValueError: If list is empty or contains non-numeric values.
    TypeError: If numbers is not a list.
"""
```