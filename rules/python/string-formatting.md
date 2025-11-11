# String Formatting

## F-Strings (Preferred)
- **Use f-strings** for string formatting in Python 3.6+
  - Syntax: `f"Hello, {name}! You are {age} years old."`
  - Most readable, concise, and performant
  - **Supports expressions**: `f"Sum: {x + y}"`
  - **Supports format specifiers**: `f"Pi: {3.14159:.2f}"`

## Avoid Deprecated Methods
- **Avoid % formatting**: `"Hello %s" % name` (outdated)
- **Avoid .format()**: `"Hello {}".format(name)` (verbose)

## F-String Best Practices
- **Keep expressions simple** within f-strings; move complex logic to variables
- **Use format specifiers** for numeric precision: `f"{value:.2f}"`
- **Escape literal braces** with double braces: `f"{{literal braces}}"`
- **Maintain line length limits**; break long f-strings across multiple lines