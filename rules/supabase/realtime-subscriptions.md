# Realtime & Subscriptions

## Realtime Subscriptions
- **Subscribe to specific events** — Subscribe to specific events (INSERT, UPDATE, DELETE) on relevant tables only
- **Filter subscriptions** — Filter subscriptions by table and specific column values to reduce message volume
- **Unsubscribe when done** — Unsubscribe from channels when components unmount or subscriptions are no longer needed
- **Clean up resources** — Use `removeChannel()` to clean up resources and prevent memory leaks
- **Load initial data before subscription** — Load initial data with a SELECT query before subscribing to avoid missing updates between load and subscription

## Performance Considerations
- **Limit concurrent subscribers** — Limit concurrent subscribers to prevent performance degradation; switch to Broadcast at ~1000 concurrent subscribers
- **Use Broadcast for messaging** — Use Broadcast channels for high-frequency, non-persistent messaging patterns
- **Ensure single-threaded publishers** — Ensure single-threaded publishers for Broadcast to guarantee message ordering
- **Implement subscriber ordering** — Implement ordering on the subscriber side for multi-publisher scenarios
- **Enable realtime selectively** — Enable realtime on specific tables in the dashboard; avoid enabling on high-write tables unnecessarily