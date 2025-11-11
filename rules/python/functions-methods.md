# Functions and Methods

## Function Design Principles
- **Single Responsibility**: Each function should do one thing well
  - If function name contains "and", it likely does multiple things
  - If description requires complex explanations, split into smaller functions

### Function Parameters
- **Accept only arguments the function actually uses**
- **Limit to 3 or fewer parameters**; use a class if more are needed
- **Use keyword-only arguments for clarity**: `def process(*, count=10, verbose=False)`
- **Provide sensible defaults** for optional parameters

### Function Return Values
- **Return meaningful data**; use generators for large sequences
- **Return consistent types**; avoid returning `None` or different types
- **Raise exceptions for error conditions** instead of returning error codes

## Function Naming
- **Use verbs** for functions that perform actions: `calculate_total()`, `validate_email()`
- **Use nouns** for functions that return values: `get_user_count()`, `current_temperature()`
- **Avoid generic names** like `process()` or `handle()`; be specific

## Docstrings for Functions
- **Every public function must have a docstring**
- **Document parameters, return value, and exceptions raised**
- **Include examples** for complex functions
- **Use PEP 257 conventions**