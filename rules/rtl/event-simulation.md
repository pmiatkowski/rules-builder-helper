## Event Simulation & User Interactions

- **Use `userEvent` instead of `fireEvent`** — Replace `fireEvent` with `@testing-library/user-event` as it simulates realistic user interactions (multiple events for single action)
- **Call `userEvent.setup()` before interactions** — Invoke `setup()` to initialize the fake user environment before using user-event methods for proper event simulation
- **fireEvent is deprecated for interactions** — Only use `fireEvent` for low-level events where `userEvent` doesn't yet support the interaction
- **User interactions include cascading events** — User typing triggers `keyDown`, `keyPress`, `keyUp`, and `input` events; `userEvent` handles this, `fireEvent.change()` only triggers `change`
- **Use imperative methods for focus/blur** — Call `.focus()` and `.blur()` directly on elements instead of using `fireEvent` for focus operations
- **Realistic event sequences matter** — `userEvent` can catch bugs that `fireEvent` misses because it simulates actual browser event sequences