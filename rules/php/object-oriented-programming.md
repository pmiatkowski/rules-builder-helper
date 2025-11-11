## Classes & Object-Oriented Programming

### Class Declaration
- **Class Keyword** — Class keyword MUST be on its own line
- **Brace Placement** — Opening brace MUST be on same line as class keyword
- **One Class Per File** — One class per file
- **Single Responsibility** — Class SHOULD follow SRP (Single Responsibility Principle)

### Class Organization
- **Constants First** — Constants MUST come first
- **Properties Before Methods** — Properties MUST come before methods
- **Visibility Order** — Properties SHOULD be ordered: public, protected, private
- **Constructor First** — Constructor SHOULD come first among methods
- **Public Methods First** — Public methods SHOULD come before protected/private methods

### Properties
- **Visibility Declaration** — Properties MUST declare visibility: `public`, `protected`, or `private`
- **Property Type Hints** — Properties SHOULD have type hints — e.g., `private string $name`
- **Default Values** — Properties SHOULD have default values when sensible
- **Readonly Properties** — Readonly properties (PHP 8.1+) SHOULD be used when value never changes — e.g., `public readonly string $id`

### Methods
- **Visibility Declaration** — Methods MUST declare visibility: `public`, `protected`, or `private`
- **Method Type Hints** — Methods SHOULD have type hints for parameters and return types
- **Static Keyword** — Static methods MUST use `static` keyword — e.g., `public static function getInstance()`
- **Abstract Methods** — Abstract methods MUST have `abstract` keyword — e.g., `abstract public function process();`

### Constructors
- **Constructor Promotion** — Constructor promotion (PHP 8.0+) MAY be used — e.g., `public function __construct(private string $name)`
- **Property Creation** — Constructor parameters with visibility automatically become properties
- **Parent Constructor** — Constructor MUST call parent constructor if extending a class — e.g., `parent::__construct($value)`

### Inheritance & Interfaces
- **Interface Implementation** — Classes SHOULD implement interfaces when defining contracts
- **Abstract Base Classes** — Abstract base classes SHOULD be used for shared behavior
- **Interface Contracts** — Interfaces SHOULD define the contract (method signatures)
- **Concrete Implementation** — Implementation SHOULD be in concrete classes