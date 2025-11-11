# Code Organization and Documentation

## SQL Script Organization
- **Rule** — Use lowercase `snake_case` for file names with `.sql` extension
- **Rule** — File naming: `001_initial_schema.sql`, `002_add_users_table.sql`, etc., with sequence numbers
- **Rule** — Organize scripts by logical version or release number
- **Rule** — Include timestamp comments at top: `-- Created: 2024-11-06 15:30:00`
- **Rule** — Group related statements logically; separate schema creation from data population

## Commenting Guidelines
- **Rule** — Use `--` for single-line comments; keep comments concise and explanatory
- **Rule** — Use `/* ... */` for multi-line comments; explain complex logic or non-obvious decisions
- **Rule** — Comment constraints explaining business rules or data validation logic
- **Rule** — Comment indexes explaining why specific columns are indexed
- **Rule** — Comment functions explaining parameters, return values, and usage examples
- **Rule** — Avoid obvious comments (e.g., `-- Select all users`); comment the "why", not the "what"
- **Rule** — Update comments when code changes; outdated comments create confusion

## Function Documentation
- **Rule** — Use comment header with purpose, parameters, return value description
- **Rule** — Example format:
  ```
  -- Function: calculate_order_total(order_id_in)
  -- Purpose: Calculate total amount for order including tax
  -- Parameters: order_id_in (INTEGER) - Order identifier
  -- Returns: NUMERIC - Total amount with tax
  -- Example: SELECT calculate_order_total(12345);
  ```
- **Rule** — Document error conditions and edge cases
- **Rule** — Include usage examples for complex functions

## Constraint Documentation
- **Rule** — Document constraints explaining business rules and data integrity requirements
- **Rule** — Example: `-- Constraint: Status must be one of: pending, active, completed, archived`
- **Rule** — Add comments for non-obvious check constraints

## View Documentation
- **Rule** — Document views explaining what data they contain and intended usage
- **Rule** — Include business context; explain what questions the view answers
- **Rule** — Note dependencies on base tables or other views

## Version Control
- **Rule** — Include all database schema changes in version control (Git)
- **Rule** — Use migration tools (Flyway, Liquibase) to manage schema versions
- **Rule** — Tag releases with semantic versioning (e.g., `v1.2.3`)
- **Rule** — Include migration rollback scripts for reversibility
- **Rule** — Document breaking changes in migration files

## Schema Documentation
- **Rule** — Maintain separate documentation file with entity-relationship diagram (ERD)
- **Rule** — Document business rules and data constraints
- **Rule** — Include glossary of technical terms and abbreviations
- **Rule** — Document any special conventions or patterns used in schema
- **Rule** — Keep documentation synchronized with actual schema