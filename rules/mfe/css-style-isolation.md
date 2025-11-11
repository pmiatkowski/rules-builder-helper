## CSS & Style Isolation

### CSS Scoping
- **Scope CSS to Micro-Frontend** — All CSS specific to a micro-frontend must be scoped to prevent class name collisions with other micro-frontends.

### CSS Modules
- **Use CSS Modules** — Implement CSS modules within each micro-frontend to automatically generate unique class names; prevents global namespace pollution.

### CSS-in-JS
- **Use CSS-in-JS for Component Scoping** — Utilize CSS-in-JS libraries (styled-components, Emotion) that encapsulate styles within components; provides automatic scoping and runtime flexibility.

### Manual Prefixing
- **Prefix CSS Classes with Namespace** — Manually prefix all CSS classes with the micro-frontend name or unique identifier if CSS modules are not available; ensures visual isolation.

### Attribute-Based Scoping
- **Use Data Attributes for Scoping** — Apply unique data attributes to container elements and use them in CSS selectors to scope styles; enables scoping with build-tool support.

### Shadow DOM Isolation
- **Shadow DOM for Strong Isolation** — Use Web Component Shadow DOM for complete CSS isolation; provides browser-native encapsulation but requires careful consideration of slot usage.

### Shared CSS Strategy
- **Shared Design System Only** — Only share design system/utility CSS across micro-frontends; avoid sharing component-specific styles that could create unexpected dependencies.

### CSS Deduplication
- **One Copy of Shared CSS** — Ensure shared CSS loads exactly once in the application; use module federation's `shared` configuration to deduplicate CSS-in-JS libraries.

### Global Style Respect
- **Avoid Global Style Modifications** — Never modify global styles, body styles, or document-level styles from within a micro-frontend; respect host application's styling.

### Automated Prefixing
- **PostCSS Plugins for Automatic Prefixing** — Use PostCSS selector-prefix plugins to automatically scope all CSS selectors without manual prefix additions.