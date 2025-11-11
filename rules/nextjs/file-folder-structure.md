## File & Folder Structure

- **Kebab-Case Naming** — Use `kebab-case` for all file and folder names to ensure URL-friendly paths and cross-platform compatibility; example: `user-profile.tsx`, `product-card.tsx`
- **PascalCase Component Exports** — Export React components with `PascalCase` names that match the file name (converted from kebab-case); example: file `user-profile.tsx` exports `UserProfile` component
- **CamelCase Variables** — Use `camelCase` for variables, props, and hook names; example: `userSettings`, `handleSubmit`, `useAuthState`
- **Hook Naming Convention** — Prefix custom hook file names and exported function names with `use`; example: `useAuthState`, `useFetchData`, file name `use-auth-state.ts`
- **Feature-First Organization** — Organize files by feature/domain first, then by type (components, hooks, utils); example: `features/auth/components/login-form.tsx`, `features/dashboard/hooks/use-dashboard.ts`
- **Route Groups** — Use route groups with parentheses syntax `(groupName)` to organize routes without affecting URL structure; example: `(auth)/login/page.tsx` creates `/login` not `/(auth)/login`
- **Shared Components Location** — Place shared components in a `components` directory at root or within `src/`; place page-specific components inside feature directories
- **Utility Directories** — Create `lib` or `utils` directories for shared utilities, helpers, and service functions; distinguish between application-level (`lib`) and small helper functions (`utils`)
- **Test File Organization** — Use `__tests__`, `__mocks__`, or `.test.ts`/`.spec.ts` suffixes consistently for test files near implementation files