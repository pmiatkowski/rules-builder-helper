## Naming Conventions

### General Naming Rules

- **Use camelCase for local variables and functions** — Start with lowercase letters (e.g., `myVariable`, `calculateTotal`); this applies to unexported identifiers.
- **Use PascalCase for exported names** — Start with uppercase letters for exported functions, types, and constants (e.g., `MyFunction`, `UserService`); this makes them accessible outside the package.
- **Avoid underscores in names** — Use camelCase instead of snake_case; Go's style strongly discourages underscores in identifiers.
- **Use descriptive, self-explanatory names** — Choose names that clearly convey meaning and purpose; avoid single-letter variables except for loop counters or short-lived values.
- **Avoid overly long names** — Balance between descriptiveness and brevity; aim for clarity without verbosity (e.g., `user` instead of `usr`, `product` instead of `prod`, but not `userAccountInformationContainer`).
- **Don't use cryptic abbreviations** — Use common, well-known abbreviations only (e.g., `id`, `db`); avoid obscure or project-specific acronyms.
- **Use consistent naming patterns** — Apply the same naming scheme throughout the codebase; consistency aids readability and maintenance.

### Package Naming

- **Package names must be lowercase** — Always use lowercase, single-word package names (e.g., `http`, `json`, `fmt`); never use camelCase or PascalCase.
- **Keep package names short and descriptive** — Choose names that immediately convey the package's purpose; avoid unnecessary words.
- **Avoid generic package names** — Don't use vague names like `util`, `helper`, or `common`; be specific about functionality (e.g., `converter`, `validator`, `formatter`).
- **Use the last component of the import path as the package name** — Avoid package names that don't match the directory name.
- **Never use underscores in package names** — Keep package names simple and clean without separators.

### Function and Method Naming

- **Prefix predicates with `Is`, `Has`, `Can`, or `Should`** — Make boolean-returning functions clear (e.g., `IsValid()`, `HasPermission()`, `CanDelete()`).
- **Use action verbs for function names** — Start with a verb when the function performs an action (e.g., `Create()`, `Delete()`, `Calculate()`, `Validate()`).
- **Keep receiver names short** — Use single or two-letter names for method receivers (e.g., `func (u *User)`, `func (db *Database)`); typically use the first letter(s) of the type.
- **Avoid redundancy in method names** — Don't repeat the type name in the method (e.g., use `User.Name()` instead of `User.UserName()` or `User.GetUserName()`).
- **Use `New` prefix for constructors** — Return a new instance of a type using `NewTypeName()` pattern (e.g., `NewUser()`, `NewDatabase()`).

### Variable and Constant Naming

- **Use ALL_CAPS for constants** — Constant names should be in uppercase with underscores between words (e.g., `MAX_RETRIES`, `DEFAULT_TIMEOUT`), though Go's convention is less strict than other languages.
- **Use lowercase with underscores for package-level constants** — Following Go idioms, many projects use `maxRetries` format for clarity, but check team standards.
- **Use short names for loop counters** — Single letters like `i`, `j`, `k` are acceptable for loop variables with very limited scope.
- **Use descriptive names for non-trivial variables** — Never use single letters for complex or long-lived variables; always choose meaningful names.
- **Error variables use `err` by convention** — Always use `err` for error variables (e.g., `err := someFunction()`); never use `e`, `error`, or custom names.
- **Use context-aware variable names** — Choose names that make sense in context; a variable named `age` is clear, but `a` is not.

### Type Naming

- **Use nouns for type names** — Type names should be nouns (e.g., `User`, `Product`, `Handler`), not verbs or adjectives.
- **Use descriptive interface names** — Keep interface names short and meaningful (e.g., `Reader`, `Writer`, `Logger`, `Handler`); typically single-word or two-word names.
- **Avoid `I` prefix for interfaces** — Go interfaces don't use the `IInterface` naming pattern; just use `Interface` (e.g., `Reader`, not `IReader`).
- **Suffix custom error types with `Error`** — Create error types by appending `Error` to the name (e.g., `ValidationError`, `DatabaseError`).
- **Use generic interface names for common behaviors** — Leverage standard library patterns (e.g., `io.Reader`, `io.Writer`, `fmt.Stringer`).