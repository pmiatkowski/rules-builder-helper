## Configuration & Build Setup

- **Tailwind Config File Structure** — Organize `tailwind.config.js` logically: theme customization, content paths, plugins, and build options. Use clear comments to document why customizations exist and link to related design system documentation.

- **Plugin Integration Order** — When using multiple Prettier plugins, ensure `prettier-plugin-tailwindcss` loads **last** to avoid conflicts with other formatting plugins. Order: other plugins → tailwindcss plugin.

- **Content Glob Patterns** — Use precise glob patterns in the `content` array to avoid scanning unrelated files. Example: `['./src/**/*.{js,jsx,ts,tsx}']` excludes `node_modules` and build artifacts automatically.

- **Layer Directive Organization** — Use `@layer base`, `@layer components`, and `@layer utilities` in your CSS to place custom styles in the appropriate Tailwind layer, ensuring correct specificity and cascade order.