## State Variants & Interactivity

- **State Variant Prefixes** — Apply state variants consistently with prefixes: `hover:` for mouse-over, `focus:` for keyboard/click focus (accessibility), `active:` for pressing/activation, `visited:` for links, `disabled:` for disabled elements.

- **Focus for Accessibility** — Always include `focus:` variants on interactive elements to support keyboard navigation. Example: `focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2` provides clear keyboard navigation indicators.

- **Group Variants for Parent-Child Relationships** — Use `group` and `group-hover:` or `group-focus:` to style child elements based on parent interaction state. Essential for cards, list items, and composite interactive elements.

- **Peer Variants for Sibling Styling** — Apply `peer` and `peer-focus:` to style elements based on sibling state, particularly useful for label color changes when associated inputs receive focus.

- **Combine Multiple State Variants** — Stack state variants with responsive prefixes for complex interactions. Example: `lg:hover:focus:bg-blue-700` applies background color only on large screens when both hovered and focused.