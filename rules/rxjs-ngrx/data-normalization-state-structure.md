## Data Normalization & State Structure

- **Flatten state structure to avoid nested objects** - Deep nesting makes selectors complex and hurts performance; normalize data using entity keys/IDs
- **Use @ngrx/entity for collection management** - EntityAdapter provides normalized state, pre-built selectors (selectAll, selectEntities, selectIds, selectTotal), and CRUD operations
- **Normalize foreign keys instead of storing objects** - Store only IDs in collections; use selectors to join and denormalize related data on-demand for views
- **Create separate normalized slices for each entity type** - Users, products, comments each have their own EntityState; avoids duplication and simplifies queries
- **Avoid parametrized selectors** - Prefer selector factories combined with specific selectors; parameter-based selectors don't memoize properly and re-run on every selector call