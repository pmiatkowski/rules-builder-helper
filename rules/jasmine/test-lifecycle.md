# Test Lifecycle & Setup/Teardown

## Setup with beforeEach
- **Configure TestBed in beforeEach** — Place TestBed configuration and component fixture creation in beforeEach() to execute before each test
- **Initialize instances in beforeEach** — Initialize component instances, services, and mocks to guarantee clean state
- **Trigger initial change detection** — Call fixture.detectChanges() in beforeEach() after component creation to bind data

## Teardown with afterEach
- **Clean up resources** — Use afterEach() to clean up resources, unsubscribe from observables, and reset spies or timers
- **Clear timers** — Clear any timers set during tests using tick() or flush() to prevent timing issues in subsequent tests

## Avoid Shared State with beforeAll/afterAll
- **Use beforeAll/afterAll sparingly** — These execute once for the entire suite, not per test
- **Document dependencies clearly** — Shared state across tests can cause unpredictable behavior; if used, document dependencies
- **Prefer beforeEach/afterEach** — Use these to maintain test isolation