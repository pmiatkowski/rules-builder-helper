## Class Ordering & Organization

- **Concentric CSS Approach** — Order utility classes from outside-to-inside: positioning → box model → borders → backgrounds → typography → visual effects. This creates predictable, scannable patterns that improve code maintainability and readability.

- **Consistent Ordering Priority** — Implement class ordering as: (1) positioning/inset/top/right/bottom/left, (2) margin, (3) padding, (4) outline/border, (5) height/width/min/max dimensions, (6) display/flexbox/grid, (7) backgrounds, (8) typography/text properties, (9) visual effects/transitions/animations.

- **Base-Component-Utility Layers** — Sort classes by Tailwind's layer system: base layer classes first (e.g., `container`), then components layer, then utility classes last. This ensures proper CSS specificity and predictable behavior.

- **Custom Classes to Front** — Place custom non-Tailwind classes (e.g., third-party library classes) at the beginning of the class string for visibility and to indicate non-standard dependencies.

- **Shorter Shorthand Classes** — Always use shorthand notation when possible (e.g., `p-4` instead of `pt-4 pr-4 pb-4 pl-4`, `mx-2` instead of `ml-2 mr-2`, `m-0` instead of separate directional margins).

- **Automatic Sorting with Prettier** — Use the official `prettier-plugin-tailwindcss` to enforce consistent class ordering across your codebase. Configure it in `.prettierrc` and ensure it loads last if using multiple plugins.