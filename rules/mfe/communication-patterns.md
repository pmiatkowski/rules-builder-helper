## Communication Patterns

### Communication Strategy
- **Minimal Communication Between Micro-Frontends** — Keep inter-micro-frontend communication minimal and simple; reduces coupling and simplifies debugging.

### Browser Native Communication
- **Use Custom Events for Browser-Based MFEs** — Implement browser's native CustomEvent API for loose-coupled pub-sub communication between micro-frontends in shared runtime.

### Message Bus Implementation
- **Implement Custom Message Bus** — Build lightweight pub-sub mechanism for structured event-driven communication; provides organization, debugging capabilities, and framework agnosticism.

### Method Call Avoidance
- **Avoid Direct Method Calls** — Do not call methods directly on other micro-frontends; instead use message passing or events to maintain autonomy and independence.

### Contract Definition
- **Define Clear Event Contracts** — Document all published and subscribed events with their payload structures; enables contract testing and prevents silent failures from API mismatches.

### Data Serialization
- **Use Postable Objects Only** — Pass only serializable data through events and messages; avoid passing function references or circular objects to ensure micro-frontends remain truly independent.

### Request-Response Pattern
- **Implement Request-Response Pattern Carefully** — If implementing RPC-like communication, clearly define timeout behavior and error handling; prevent cascade failures if a micro-frontend is unavailable.

### Framework Compatibility
- **Framework-Agnostic Communication** — Choose communication mechanisms (events, message bus, postMessage) that work across different frameworks and technologies.