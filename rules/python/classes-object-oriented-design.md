# Classes and Object-Oriented Design

## Class Definition
- **Class names use PascalCase**
- **Keep classes focused**; follow Single Responsibility Principle
- **Document class purpose, attributes, and behavior** in class docstring

## Methods
- **Instance methods**: First parameter is `self`
- **Class methods**: Use `@classmethod` decorator, first parameter is `cls`
- **Static methods**: Use `@staticmethod` for utility functions not requiring instance data
- **Private methods**: Prefix with single underscore `_private_method()`
- **Special methods**: Use double underscores only when name collision with subclasses is likely

## SOLID Principles (Abbreviated)
- **Single Responsibility**: Class has one reason to change
- **Open/Closed**: Open for extension, closed for modification
- **Liskov Substitution**: Subclasses must behave like base classes
- **Interface Segregation**: Interfaces specific to clients, not fat interfaces
- **Dependency Inversion**: Depend on abstractions, not concrete implementations