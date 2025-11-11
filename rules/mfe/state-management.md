## State Management

### Local State Strategy
- **Local State First** — Each micro-frontend should manage its own state independently as much as possible; ensures true decoupling and independent development/testing cycles.

### Global State Guidelines
- **Global State Only When Necessary** — Share state globally only for cross-cutting concerns like user authentication, theme preferences, or language settings that multiple micro-frontends genuinely need access to.

### Store Architecture
- **Avoid Centralized Data Store Sharing** — Do not share a monolithic Redux/Vuex store across micro-frontends; prevents tight coupling and makes it difficult for teams to work independently.

### Shared State Implementation
- **Use Shared Global State Module** — Create an isolated, versioned micro-frontend or shared library specifically for managing global state accessible to other micro-frontends.

### Event-Driven State
- **Use Custom Events for State Synchronization** — Leverage browser CustomEvent API or event bus patterns to broadcast state changes between micro-frontends without direct dependencies.

### Service-Based State
- **Implement Shared Services for Specific Concerns** — Create dedicated shared services (e.g., AuthService) for specific cross-cutting concerns; centralizes logic while maintaining loose coupling.

### Browser Storage
- **Store and LocalStorage for Shared Preferences** — Use browser storage APIs for non-critical shared state like theme or language preferences; implement Storage event listeners for real-time synchronization.

### State Communication
- **Event-Driven State Management** — Emit events when state changes occur; other micro-frontends subscribe to events and react independently without direct calls or tight coupling.