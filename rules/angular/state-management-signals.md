## State Management with Signals

- **Use Angular signals for local component state** - Manage boolean flags and simple state transformations with signals for better performance than observables
- **Use signal(), computed(), and effect() appropriately** - Use `signal()` for readable state containers, `computed()` for derived reactive state, and `effect()` for side effects
- **Update signals with set() and update()** - Use `set()` to replace values entirely or `update()` for transformations based on current values to maintain immutability
- **Mark signal inputs with readonly** - Prevent external modification of component inputs to enforce immutability at the input boundary
- **Use computed() signals for derived state** - Instead of calculating values in getter methods or templates, use computed signals to memoize calculations and update reactively