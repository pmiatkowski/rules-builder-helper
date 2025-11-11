## Template Standards

- **Use new built-in control flow syntax** - Use `@if`, `@for`, `@switch` instead of `*ngIf`, `*ngFor`, `*ngSwitch` for better intuition and type narrowing
- **Avoid complex logic in templates** - Move async operations, chained conditions, and API calls to component methods; keep templates declarative and under 80 characters per line
- **Keep template expressions simple and minimal** - Avoid calling methods from template expressions as this triggers change detection every cycle
- **Order template bindings consistently** - Follow this order: structural directives, animation triggers, element references, HTML attributes, string inputs, interpolated inputs, two-way bindings, output events
- **Use optional chaining and nullish coalescing** - Use `?.` and `??` operators to safely handle null/undefined values without verbose checks
- **Use class binding patterns** - Prefer `[class.className]="condition"` for single classes and `[ngClass]="{ className: condition }"` for multiple conditional classes
- **Use ng-container for structural logic** - Use `ng-container` when you need structural logic without adding extra DOM elements
- **Use the async pipe for observables** - Automatically handle subscription management and prevent memory leaks
- **Apply trackBy functions with ngFor** - Help Angular identify list items to reuse DOM nodes instead of recreating them