## Hooks and State Management

- **Call hooks only at top level** — Do not call hooks inside loops, conditions, nested functions, or try/catch blocks; always invoke at component body top level before any early returns
- **Only call hooks from React functions** — Invoke hooks from functional components or custom hooks; never from regular JavaScript functions or event handlers
- **Use useCallback sparingly** — Only memoize callbacks when they're dependencies for memoized child components (React.memo) or dependency arrays; avoid overusing as it adds overhead
- **Use useMemo carefully** — Memoize expensive computations or object/array references when needed for referential integrity in dependencies; unnecessary memoization slows initial renders
- **Leverage React 19 automatic memoization** — React Compiler eliminates need for manual React.memo, useMemo, and useCallback in many cases; write code naturally and let compiler optimize
- **Use use() hook for async operations** — React 19's use() hook works with promises and async-safe context; can be called conditionally unlike regular hooks; simplifies async state management
- **Keep state local when possible** — Store state in the nearest component that needs it to avoid unnecessary re-renders; use custom hooks for reusable stateful logic
- **Use useReducer for complex state** — When state involves multiple related values or complex transitions, useReducer provides clearer intent than multiple useState calls
- **Implement useCallback for form handlers** — Memoize form handlers if passed to memoized child components; otherwise avoid memoization overhead