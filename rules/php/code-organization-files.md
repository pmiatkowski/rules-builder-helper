## Code Organization & Files

### Directory Structure
- **PSR-4 Autoloading** — Project SHOULD follow PSR-4 autoloading structure
- **Source Directory** — Source code SHOULD be in `src/` directory
- **Test Directory** — Tests SHOULD be in `tests/` directory
- **Configuration Directory** — Configuration SHOULD be in `config/` directory
- **Public Directory** — Public files SHOULD be in `public/` directory

### File Naming
- **PHP Extension** — PHP files MUST use `.php` extension
- **Class-File Matching** — Class files SHOULD match class name exactly — e.g., `User.php` for `User` class
- **Interface File Suffix** — Interface files MAY use suffix — e.g., `LoggerInterface.php`
- **Abstract Class Indication** — Abstract class files MAY indicate abstraction — e.g., `AbstractRepository.php`

### Imports & Dependencies
- **Explicit Imports** — All dependencies MUST be explicitly imported/used at file top
- **Avoid Circular Dependencies** — Circular dependencies MUST be avoided
- **Dependency Injection** — Dependencies SHOULD be injected (Dependency Injection pattern)
- **Minimize Global State** — Global state usage SHOULD be minimized