## File Naming Conventions

### General File Naming Rules
- **Use kebab-case for all file and folder names** - avoids case-sensitivity issues across Windows/Linux/macOS and makes URLs friendly
- **Keep file names short but descriptive** - clearly indicate file purpose without being verbose
- **Avoid generic names like `helpers.ts`, `utils.ts`, or `common.ts`** - name files after their primary export or purpose
- **File name should reflect exported content** - if a file exports a class `UserProfile`, name it `user-profile.ts`
- **Never pluralize file names unless it's an array type file** - use singular form (e.g., `user.ts` not `users.ts`)
- **Avoid special characters except hyphens** - stick to alphanumeric characters and hyphens only

### Component Files
- **React/Vue components: kebab-case file name** - e.g., `user-profile.tsx`, `dashboard-header.vue`
- **Component name inside file: PascalCase** - the exported function/class should be `UserProfile` or `DashboardHeader`
- **File name matches component name in kebab-case** - `user-profile.tsx` exports `UserProfile` component
- **Variant or themed components** - append descriptor, e.g., `user-profile-dark.tsx` or `user-profile-mobile.tsx`
- **Component template/style files: same base name as component** - `user-profile.tsx`, `user-profile.module.css`, `user-profile.html`

### Test Files
- **Unit test files: `[name].spec.ts` or `[name].test.ts` suffix** - standard convention recognized by Jest, Vitest, and other test runners
- **Integration test files: `[name].integration.spec.ts`** - clearly distinguish from unit tests
- **E2E test files: `[name].e2e.ts`** - place in separate `e2e/` or `__tests__/` directory
- **Test file location: adjacent to implementation file** - keep `user-profile.spec.ts` in same folder as `user-profile.tsx`
- **Alternatively use `__tests__/` subdirectory** - Facebook convention, allows language-agnostic test discovery

### Service and Handler Files
- **Service files: `[domain]-service.ts` or `[domain].service.ts`** - e.g., `user-service.ts`, `payment-service.ts`
- **API endpoint handlers: `[resource]-handler.ts`** - e.g., `user-handler.ts`, `order-handler.ts`
- **Event handlers: `on-[event-name].ts`** - e.g., `on-user-created.ts`, `on-payment-completed.ts`
- **Middleware: `[middleware-name]-middleware.ts`** - e.g., `auth-middleware.ts`, `error-middleware.ts`

### Hook Files
- **Custom hook files: `use-[feature-name].ts`** - e.g., `use-auth.ts`, `use-form-validation.ts`, `use-fetch-data.ts`
- **Hook file name matches exported hook name** - `use-auth.ts` exports `useAuth` hook
- **Composable hooks: `use-[concern].ts`** - clearly indicate what the hook does

### Type and Interface Files
- **Types/Interface files: `[domain].types.ts` or `types.ts`** - e.g., `user.types.ts`, `payment.types.ts`
- **Alternatively place types in `types/` directory** - e.g., `types/user.ts`, `types/payment.ts`
- **Index barrel file for types: `index.ts` in types folder** - centralize and re-export all types
- **Avoid prefixing types with `I` or `T`** - `User` not `IUser`; let naming context convey intent

### Configuration and Constant Files
- **Configuration files: `[service]-config.ts`** - e.g., `database-config.ts`, `auth-config.ts`
- **Environment-specific configs: `config.[environment].ts`** - e.g., `config.development.ts`, `config.production.ts`
- **Constants files: `constants.ts` or `[domain]-constants.ts`** - e.g., `api-constants.ts`, `validation-constants.ts`
- **Enum files: `[domain].enum.ts`** - e.g., `user-role.enum.ts`, `payment-status.enum.ts`

### Utility and Helper Files
- **Utility files: `[domain]-utils.ts` or `utils.ts`** - e.g., `date-utils.ts`, `string-utils.ts`
- **Helper files: `[concern]-helpers.ts`** - e.g., `error-helpers.ts`, `validation-helpers.ts`
- **Avoid mixing multiple unrelated utilities** - split into domain-specific files for better tree-shaking and code splitting