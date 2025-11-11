## Namespaces & Use Statements

### Namespace Declaration
- **Namespace Placement** — Namespace MUST be declared after `declare(strict_types=1);`
- **PSR-4 Compliance** — Namespace SHOULD follow PSR-4 standard
- **Directory Structure Reflection** — Namespace structure SHOULD reflect directory structure
- **Vendor Prefix** — Namespace prefix SHOULD start with vendor or company name — e.g., `App\`, `Company\`

### Use Statements
- **Use Statement Placement** — Use statements MUST come after namespace declaration
- **Logical Grouping** — Use statements SHOULD be grouped logically (classes, interfaces, traits, functions, constants)
- **Alphabetical Sorting** — Use statements within groups SHOULD be sorted alphabetically
- **Alias Usage** — Use statements with aliases use `as` keyword — e.g., `use DateTime as DT;`

### PSR-4 Compliance
- **Namespace Levels** — Vendor/package namespace MUST have at least two levels — e.g., `App\Database`
- **Directory Correspondence** — Remaining namespace portions MUST correspond to directory structure
- **File-Name Matching** — Class file MUST match class name exactly — e.g., `User` class in `User.php`