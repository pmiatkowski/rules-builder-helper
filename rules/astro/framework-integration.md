## Framework Integration

- **Use astro add command** — Install official framework integrations using `astro add <framework>` (e.g., `astro add react`, `astro add vue`, `astro add svelte`) rather than manually editing package.json
- **Understand component isolation** — Each framework component (React, Vue, Svelte) is rendered as an isolated island and cannot directly import Astro components
- **Pass content via slots** — Share Astro component content to framework components using slots; wrap the framework component in an Astro component and use `<slot />` to inject content
- **Share state across frameworks** — Use a state management library like Nanostores to share state between different framework components (supports React, Vue, Svelte, Astro)
- **Apply appropriate client directives** — Use the appropriate client directive when rendering framework components to control hydration strategy
- **Import with file extensions** — Import framework components using the file extension (e.g., `import Counter from './Counter.jsx'` for React, `import Greeting from './Greeting.vue'` for Vue)
- **Nest framework components correctly** — Nest framework components within Astro components, not the reverse; Astro components cannot be imported into framework component files
- **Configure integrations properly** — Use the specific integration's configuration options in `astro.config.mjs` to customize framework-specific behavior