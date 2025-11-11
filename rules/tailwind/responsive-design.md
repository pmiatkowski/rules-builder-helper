## Responsive Design

- **Mobile-First Approach** — Always design for mobile (base classes without prefixes) and progressively enhance for larger screens using breakpoint prefixes (`sm:`, `md:`, `lg:`, `xl:`, `2xl:`). This ensures optimal experience on constrained devices first.

- **Responsive Prefixes Placement** — Apply responsive modifiers to base classes consistently throughout your codebase. Example: `text-sm md:text-base lg:text-lg` applies different text sizes at each breakpoint in ascending order.

- **Breakpoint Hierarchy** — Use Tailwind's standard breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px, 2xl: 1536px) and avoid creating custom breakpoints unless absolutely necessary for design requirements outside these ranges.

- **Responsive Container Queries** — Leverage the `container` utility class with responsive padding/max-width constraints to create self-contained responsive layouts that adapt independently of viewport size.