# Naming Conventions

## General Rules
- **Rule** — Use only lowercase letters, underscores, and numbers in all object names; first character must be lowercase letter
- **Rule** — Follow `snake_case` consistently for all database objects (tables, columns, functions, indexes)
- **Rule** — Keep object names under 63 characters maximum length
- **Rule** — Avoid quoted identifiers unless absolutely necessary; they increase complexity and reduce portability
- **Rule** — Avoid SQL reserved keywords as object names
- **Rule** — Never use multiple consecutive underscores—they reduce readability
- **Rule** — Do not start regular tables with underscores; reserve underscores prefix for internal/temporary objects

## Tables
- **Rule** — Use plural nouns to represent collections of entities (e.g., `users`, `orders`, `products`)
- **Rule** — Prefer common naming patterns and avoid irregular plural forms
- **Rule** — Be descriptive and avoid ambiguous abbreviations that could confuse developers
- **Rule** — Example: `customer_orders` instead of `cust_ord` or `c_o`

## Columns
- **Rule** — Use singular names representing individual attributes of a record
- **Rule** — Be descriptive; avoid generic names like `value`, `data`, or single letters
- **Rule** — Example: Use `order_date` instead of just `date` to avoid ambiguity
- **Rule** — For computed or derived columns, use descriptive names like `total_amount` or `calculated_price`

## Primary Keys
- **Rule** — Use `id` for simple single-column primary keys, or use `table_singular_id` for clarity (e.g., `user_id`)
- **Rule** — Prefer `BIGINT` or `UUID` for primary keys rather than `SMALLINT` or `INTEGER`
- **Rule** — UUID is recommended for distributed systems and ensures global uniqueness

## Foreign Keys
- **Rule** — Name foreign keys using the format `referenced_table_singular_id` (e.g., `user_id` for a reference to `users` table)
- **Rule** — Always include the `_id` suffix to clearly indicate a foreign key relationship
- **Rule** — Example: Column `order_id` in table `order_items` references the `orders` table

## Indexes
- **Rule** — Use consistent naming prefix: `idx_` or `index_` followed by table and column names
- **Rule** — Format: `idx_table_column` or `idx_table_column1_column2` for composite indexes
- **Rule** — Example: `idx_users_email`, `idx_orders_customer_id_created_at`
- **Rule** — For unique indexes, use prefix `uidx_` (e.g., `uidx_users_email`)
- **Rule** — For partial indexes, include descriptive suffix: `idx_table_column_active`

## Constraints
- **Rule** — Primary Key: `pk_table` (e.g., `pk_users`)
- **Rule** — Foreign Key: `fk_table_referenced_table` (e.g., `fk_orders_users`)
- **Rule** — Unique Constraint: `uq_table_column` (e.g., `uq_users_email`)
- **Rule** — Check Constraint: `ck_table_condition` (e.g., `ck_orders_status_valid`)
- **Rule** — Not Null: Generally implicit in column definition; no special naming required

## Functions and Procedures
- **Rule** — Use lowercase `snake_case` with action verbs as prefixes
- **Rule** — Format: `verb_noun` (e.g., `calculate_total`, `get_user_by_id`, `update_order_status`)
- **Rule** — Use descriptive names that clearly indicate the function's purpose
- **Rule** — Parameter names follow `snake_case` convention; use `p_` prefix or `_in`/`_out` suffix for clarity
- **Rule** — Example: `get_users_by_status(p_status)` or `calculate_order_total(order_id_in)`

## Views
- **Rule** — Use descriptive names indicating the purpose of the view
- **Rule** — Views can optionally use `v_` prefix for clarity (e.g., `v_active_users`)
- **Rule** — Materialized views can use `mv_` prefix (e.g., `mv_daily_sales_summary`)
- **Rule** — Names should describe what data the view contains, not the view type

## Schemas
- **Rule** — Use lowercase with underscores for schema names
- **Rule** — Organize related tables into meaningful schemas (e.g., `auth.users`, `billing.invoices`, `analytics.reports`)
- **Rule** — Avoid generic schema names; be specific to business domains or functional areas

## Database Names
- **Rule** — Use lowercase with hyphens or underscores as separators
- **Rule** — Make names consistent with application or service names
- **Rule** — Prefix sharded databases with business line identifier and suffix with `-shard` (e.g., `payments-shard`)
- **Rule** — Example: `myapp_production`, `analytics-prod`, `user-service-dev`

## Enum Types
- **Rule** — Use lowercase `snake_case` with descriptive names
- **Rule** — Optionally prefix enum name with related table name for clarity (e.g., `project_status` for status enum used in projects)
- **Rule** — Enum values must be lowercase (e.g., `'pending'`, `'in_progress'`, `'completed'`)
- **Rule** — Example: `CREATE TYPE task_priority AS ENUM ('low', 'medium', 'high');`

## Constants and Variables
- **Rule** — Use UPPERCASE_SNAKE_CASE for constant values in functions or procedures
- **Rule** — Local variables in functions/procedures use lowercase `snake_case`
- **Rule** — Variables starting with underscore indicate scope or special meaning (e.g., `_temporary`, `_internal`)