## Barrel Files and Exports

### Index File Pattern (Barrel Files)
- **Use `index.ts` to re-export from folders** - create central export points for directories
- **Export only public API** - don't export internal implementations or helpers
- **Single export per file principle** - use `export { }` or `export * from` syntax
- **Example: components/index.ts** - `export { Button } from './Button'`; `export { Input } from './Input'`

### When to Use Barrel Files
- **For feature modules** - re-export public components, services, types from feature folder
- **For shared component libraries** - centralize exports for easier imports
- **For utility groups** - bundle related utilities under a single namespace
- **Avoid barrel files for large directories** - use folder structure instead if directory becomes unwieldy

### When NOT to Use Barrel Files
- **For src/components directory** - too generic; let imports be explicit
- **For utility functions spread across multiple files** - import directly from files, enables better tree-shaking
- **For configuration files** - import specific configs, avoid exporting everything
- **For internal implementations** - only export public interfaces

### Import Organization
- **Group imports in order: external, internal, types/interfaces** - improves readability
- **Example import order:**
  ```typescript
  import React from 'react';
  import { fetchUser } from '@/services/user-service';
  import type { User } from '@/types/user.types';
  ```
- **Use path aliases for consistent imports** - configure `@/` to map to `src/` in tsconfig.json
- **Avoid relative imports beyond 2-3 levels** - use absolute imports or path aliases instead