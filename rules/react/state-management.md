## State Management Solutions

- **For small apps (5-20 components)** — Use Context API + useReducer for shared state; avoid prop drilling with context provider pattern
- **For medium/large apps (20+ components)** — Consider Redux Toolkit for predictable updates, devtools debugging, and team consistency; or Zustand for lighter-weight alternative
- **Avoid prop drilling** — Use context providers to share global data (theme, auth, language) without passing through intermediate components
- **Be mindful of context performance** — All consumers re-render when context value changes; split contexts to prevent unnecessary re-renders (theme context separate from data context)
- **Use context for static/rarely-changing data** — Context works best for global configuration; avoid storing frequently-changing data to prevent excessive re-renders
- **Evaluate state location** — Distinguish between local state (component-specific), shared state (multiple components), remote state (server data), and URL state (routing/filters)
- **Prefer local state over global** — Keep state as local as possible; only lift to shared state when multiple independent components need access