## Partial Hydration & Client Directives

- **Use client directives** — Apply `client:` directives to control when framework components hydrate on the client (e.g., `client:load`, `client:idle`, `client:visible`)
- **Apply client:load sparingly** — Use `client:load` only for components that must be interactive immediately upon page load (e.g., navigation menus, critical buttons)
- **Use client:idle for secondary UI** — Apply `client:idle` for secondary UI components that don't need immediate interactivity; they hydrate when the browser is idle
- **Use client:visible for viewport components** — Apply `client:visible` to components that should hydrate only when they enter the viewport; useful for carousels, modals, and below-the-fold content
- **Use client:media for responsive hydration** — Apply `client:media` to hydrate components based on a media query match (e.g., mobile navigation that only needs interactivity on smaller screens)
- **Use client:only for client-only components** — Apply `client:only` when a component must run exclusively on the client side and cannot be server-rendered (e.g., maps, real-time chat, complex canvas apps)
- **Minimize hydration footprint** — Default to static Astro components whenever possible for better performance; minimize the use of framework components with hydration
- **Hydrate interactive islands only** — Avoid hydrating the entire page; instead, hydrate only the specific interactive islands that require it
- **Create custom directives** — Use custom client directives (available in Astro 2.6+) to define unique hydration behaviors for specific use cases