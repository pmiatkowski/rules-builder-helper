## Caching Strategy

- **Use `actions/cache`** to cache dependencies and build artifacts; include path, key, and restore-keys parameters
- **Create specific cache keys** using hashes of lock files (e.g., `npm-cache-${{ hashFiles('**/package-lock.json') }}`); ensures cache invalidates when dependencies change
- **Include OS/platform information** in cache keys for multi-platform workflows; prevents using macOS cache on Ubuntu runners
- **Add fallback restore-keys** as secondary patterns to find partial matches; enables cache reuse even when lock file changes slightly
- **Target only necessary directories** in cache paths; avoid caching entire `node_modules` or build artifacts unless essential
- **Limit cache size** and regularly clean old caches; large caches increase retrieval time and storage costs
- **Never cache sensitive data** (secrets, API keys, credentials); cache only dependencies and build outputs
- **Use matrix-based cache keys** for multi-version workflows; each version gets separate cache via `key: npm-${{ matrix.node-version }}-${{ hashFiles('**/package-lock.json') }}`