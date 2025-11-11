## Classes

### Class Design

- **Follow SOLID principles** — Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion
- **Keep classes small and focused** — Under 200 lines, under 10 public methods
- **Prefer composition over inheritance** — More flexible and maintainable
- **Use abstract classes when you need to share implementation** — Template method pattern
- **Use interfaces to define contracts** — Separate interface from implementation

### Properties

- **Mark properties as private, protected, or public explicitly** — Clear access control
- **Initialize all properties in constructor or with default values** — Prevent undefined states
- **Use readonly for properties that don't change after construction** — Immutability
- **Prefer private properties and expose through methods when needed** — Encapsulation
- **Use # prefix for truly private fields** — JavaScript private syntax (ES2022)

### Methods

- **Use camelCase for method names** — Standard JavaScript convention
- **Mark methods as private, protected, or public explicitly** — Clear visibility
- **Avoid complex logic in constructors** — Keep constructors simple
- **Use static methods for utility functions related to the class** — Class-level functionality
- **Override methods explicitly with override keyword** — TypeScript 4.3+ feature

### Constructors

- **Initialize all class properties in constructor** — Ensure proper initialization
- **Keep constructors simple** — Delegate complex initialization to methods
- **Use parameter properties shorthand when appropriate** — Example: constructor(private name: string)
- **Avoid calling overridable methods in constructor** — Prevent issues in inheritance
