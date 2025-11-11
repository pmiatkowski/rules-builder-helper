# PHP 8+ Coding Standards & Best Practices

Comprehensive coding standards and best practices for modern PHP 8+ development. These guidelines combine PSR-12, PSR-4, and industry best practices to ensure consistent, maintainable, and secure code.

## Core Principles

1. **Consistency** — All code follows the same patterns and conventions
2. **Clarity** — Code intent is obvious and self-documenting
3. **Type Safety** — Strict typing throughout with `declare(strict_types=1)`
4. **Security** — Input validation, prepared statements, output escaping
5. **Maintainability** — Clear naming, organization, and documentation
6. **Modern** — Leverage PHP 8+ features for cleaner, safer code

## Categories

### File Structure & Organization
- [File Structure & Declarations](./file-structure-declarations.md) — File opening tags, encoding, and basic organization
- [Code Organization & Files](./code-organization-files.md) — Directory structure and project organization
- [Namespaces & Use Statements](./namespaces-use-statements.md) — Namespace declarations and import management

### Code Style & Formatting
- [Naming Conventions](./naming-conventions.md) — Classes, methods, variables, and constants naming
- [Formatting & Whitespace](./formatting-whitespace.md) — Indentation, spacing, and line formatting
- [Arrays](./arrays.md) — Array syntax and formatting standards

### Type System & Functions
- [Strict Types & Type Hints](./strict-types-type-hints.md) — Type declarations and hinting practices
- [Functions & Methods](./functions-methods.md) — Function declaration and parameter handling
- [Control Structures](./control-structures.md) — Conditionals, loops, and switch/match statements

### Documentation & Comments
- [Comments & Documentation](./comments-documentation.md) — PHPDoc standards and comment guidelines

### Object-Oriented Programming
- [Object-Oriented Programming](./object-oriented-programming.md) — Classes, properties, methods, and OOP principles
- [Enums & Attributes](./enums-attributes.md) — Modern PHP 8.1+ enums and attributes features

### Modern PHP Features
- [Modern PHP Features](./modern-php-features.md) — PHP 8.0+ language features and best practices
- [Version Compatibility](./version-compatibility.md) — PHP version considerations and deprecated features

### Quality & Security
- [Error Handling & Exceptions](./error-handling-exceptions.md) — Exception handling and error management
- [Security Best Practices](./security-best-practices.md) — Input validation, SQL injection prevention, XSS protection
- [Static Analysis & Tooling](./static-analysis-tooling.md) — Code quality tools and automation
- [Performance Considerations](./performance-considerations.md) — Optimization guidelines and best practices

## Quick Reference

### Essential Rules for Every PHP File

```php
<?php
declare(strict_types=1);

namespace App\Your\Namespace;

use Required\Class;
use Another\Required\Interface;

class YourClassName
{
    public function __construct(
        private string $requiredProperty,
        private ?string $optionalProperty = null
    ) {
    }

    public function getMethodName(): string
    {
        return $this->requiredProperty;
    }
}
```

### Must-Have Practices

1. **Always use `declare(strict_types=1);`** at the top of every file
2. **Use short array syntax `[]`** instead of `array()`
3. **Declare return types** on all public/protected methods
4. **Use type hints** for all function parameters
5. **Prefer `match` over `switch`** for new code
6. **Use constructor promotion** for simple property injection
7. **Follow PSR-4** for autoloading and file structure
8. **Write PHPDoc blocks** for all public methods and classes