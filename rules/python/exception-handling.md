# Exception Handling

## Try-Except Blocks
- **Keep try blocks small and focused** on code that may raise exceptions
- **Don't wrap entire functions** in try-except
- **Catch specific exceptions**, not generic `Exception` class
  - Good: `except FileNotFoundError:`, Bad: `except Exception:`
- **Handle each exception type appropriately**

## Exception Best Practices
- **Use finally clause for cleanup code** (e.g., closing files, releasing resources)
- **Prefer context managers** (`with` statements) for resource management
- **Re-raise exceptions with context** when catching and re-raising
  - Syntax: `except SomeError as e: raise NewError("context") from e`
- **Use from None** only if suppressing the original traceback is intentional
- **Log exceptions with full tracebacks** for debugging
- **Provide meaningful error messages** that aid debugging

## Custom Exceptions
- **Define custom exceptions** inheriting from built-in exception classes
- **Name custom exceptions with Error suffix**: `DatabaseError`, `ValidationError`
- **Document which exceptions functions can raise** in docstrings