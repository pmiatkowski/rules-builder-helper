# Naming Conventions

## Variables and Functions
- **Use snake_case** for variable and function names (lowercase with underscores separating words)
  - Example: `user_count`, `calculate_total_price()`
  - Improves readability and follows Python convention

## Classes
- **Use PascalCase** (CapWords) for class names (capitalize first letter of each word, no underscores)
  - Example: `UserManager`, `DataProcessor`
  - Distinguishes classes from functions and variables at a glance

## Constants
- **Use UPPERCASE_SNAKE_CASE** for constants (all uppercase with underscores)
  - Example: `MAX_RETRIES`, `DATABASE_HOST`
  - Signals to developers that a value should not be modified
  - Define constants at module level, immediately after imports

## Methods
- **Use snake_case** for method names, same as functions
  - Private methods prefix with single underscore: `_internal_method()`
  - Name-mangling (double underscore) only for class-level privacy: `__private_method()`

## Modules and Packages
- **Use lowercase** names without underscores when possible; use underscores only if necessary for readability
  - Example: `models.py`, `data_processing.py`
  - Keep names short and descriptive

## Naming Best Practices
- **Use descriptive names** over abbreviations; readability trumps brevity
  - Good: `extract_user_email()`, Bad: `get_usr_eml()`
- **Avoid single-letter names** except for loop counters or mathematical variables
- **Names should express intent**; a reader should understand purpose without examining code