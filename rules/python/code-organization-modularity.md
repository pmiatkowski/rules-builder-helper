# Code Organization and Modularity

## Module Structure
- **Group related functionality into modules**
- **Keep module size reasonable**; split into multiple modules if >500 lines
- **Separate concerns**: models, logic, utilities, tests into different modules

## Package Organization
- **Create __init__.py files to define package structure**
- **Document package purpose in __init__.py docstring**
- **Use meaningful directory names** reflecting functionality

## DRY Principle (Don't Repeat Yourself)
- **Extract common code into reusable functions**
- **Avoid duplicating logic** across functions or classes
- **Use inheritance or composition** to share behavior

## Modularity Best Practices
- **Write functions and classes that are loosely coupled and highly cohesive**
- **Avoid circular imports**: structure imports carefully
- **Use composition over inheritance** for flexibility
- **Keep configuration separate** from logic (config files, environment variables)