## Naming Conventions

### Classes
- **StudlyCaps Format** — Class names MUST use StudlyCaps (PascalCase) — e.g., `UserController`, `DatabaseConnection`
- **One Class Per File** — Each class MUST be declared in its own file
- **File-Name Match** — Class name MUST match filename exactly
- **Abstract Class Prefix** — Abstract classes MAY use `Abstract` prefix — e.g., `AbstractRepository`
- **Interface Naming** — Interface names SHOULD use `Interface` suffix or follow standard naming — e.g., `UserRepositoryInterface` or `Queryable`

### Methods & Functions
- **camelCase Format** — Method/function names MUST use camelCase — e.g., `getUserById()`, `calculateTotalPrice()`
- **Action Verbs** — Names SHOULD start with a verb indicating action — e.g., `get`, `set`, `create`, `update`, `delete`, `fetch`, `validate`, `process`
- **Magic Methods** — Magic methods (constructor, etc.) MUST use standard PHP conventions — e.g., `__construct()`, `__toString()`, `__get()`, `__set()`
- **Static Method Indication** — Static methods SHOULD indicate they are static in documentation or through naming patterns

### Variables & Properties
- **camelCase Format** — Variable names MUST use camelCase — e.g., `$userName`, `$totalAmount`, `$isActive`
- **Private Property Prefix** — Private properties MUST be prefixed with underscore — e.g., `$_databaseConnection`, `$_cache`
- **Protected Property Convention** — Protected properties MAY be prefixed with underscore or left unprefixed consistently — e.g., `$_parentClass` or `$parentClass`
- **Noun Usage** — Property names SHOULD use nouns — e.g., `$user`, `$configuration`, `$count`

### Constants
- **UPPERCASE Format** — Constant names MUST be all UPPERCASE with underscores separating words — e.g., `MAX_RETRY_ATTEMPTS`, `DEFAULT_TIMEOUT`, `API_KEY`
- **Class Constants** — Class constants MUST follow same naming rules — e.g., `class Config { const API_VERSION = '2.0'; }`
- **Global Constants** — Global constants SHOULD start with the package/module name — e.g., `APP_ROOT_PATH`, `DB_CONNECTION_TIMEOUT`