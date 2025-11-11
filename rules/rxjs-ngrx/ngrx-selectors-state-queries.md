## NGRX Selectors & State Queries

- **Keep selectors in dedicated files** - Separate selectors from reducer/actions; reexport via feature index for organization
- **Use createSelector for memoization** - Selectors memoize results by default; avoid creating new selector instances per subscription
- **Combine selectors for complex queries** - Use createSelector to join multiple base selectors; enables fine-grained memoization and reusability
- **Export selectors through facade** - Expose selected state through facade service; hide Store complexity from components
- **Avoid selector factories with parameters** - Parameters break memoization; create specific selectors instead or use input-based factories cautiously
- **Create view selectors for component needs** - Design selectors to match component templates; avoid excess denormalization in each selector
- **Use selectAll() and selectEntities() from EntityAdapter** - Leverage pre-built selectors for normalized collections; provides efficient entity queries