# Robust Content

Rules for ensuring compatibility with current and future assistive technologies, following WCAG 2.1 guidelines for valid HTML markup, proper ARIA implementation, and device compatibility.

## HTML Markup Validation

### Valid HTML Structure

- **Valid HTML markup using correct syntax** — Proper tag nesting, closing tags, unique IDs, no duplicate attributes
- **Validate code using W3C Markup Validator** — To catch syntax errors that break parsing in assistive technologies
- **Deprecated HTML elements avoided** — `<font>`, `<center>`, `<frame>`, `<frameset>`, etc.; use CSS for styling and semantic HTML for structure
- **Complete and properly nested tags** — Every opening tag has corresponding closing tag, nesting follows correct hierarchy (no `<b>` wrapping `<p>`)

### ID and Attribute Management

- **Unique ID attributes on every element requiring one** — IDs must not be duplicated within a page
- **No programmatic manipulation of DOM tree** — Without updating ARIA attributes and focus management accordingly
- **Proper attribute usage** — Only use attributes allowed on specific elements according to HTML specification

## ARIA Implementation

### ARIA Fundamentals

- **Use semantic HTML first before adding ARIA** — ARIA does not add functionality, only announces information to assistive tech
- **Use ARIA attributes correctly** — Following WAI-ARIA specification; only use attributes allowed on specific roles
- **Role attribute defines what an element is** — `role="button"` for custom button, `role="dialog"` for modal
- **Do not misuse roles** — Don't use `role="button"` on a link or `role="link"` on a button; use semantic HTML if possible

### Common ARIA Roles

- **Landmark roles** — `navigation`, `main`, `complementary`, `contentinfo` for page structure
- **Interactive component roles** — `button`, `link`, `tab`, `menuitem` for interactive elements
- **Structural roles** — `heading`, `list`, `listitem` when semantic HTML unavailable

### ARIA Attributes for Names and Descriptions

- **`aria-label` provides accessible name** — For elements without visible text (icon buttons, form fields without labels)
- **`aria-labelledby` references another element's ID** — To use as accessible name (links text to heading, button to associated text)
- **`aria-describedby` provides additional description** — Beyond the accessible name (input field to error message, button to tooltip)
- **`aria-hidden="true"` hides decorative elements** — From accessibility tree; use for purely visual elements (icons, spacers)
- **`aria-hidden="true"` does not hide content visually** — Only removes from accessibility tree; use CSS `display: none` or `visibility: hidden` to hide visually

### ARIA States and Properties

- **`aria-disabled="false"` on disabled form fields** — Use HTML5 `disabled` attribute when available, not ARIA alone
- **`aria-expanded="true/false"` on collapsible elements** — Accordions, dropdowns indicating expanded/collapsed state; update dynamically
- **`aria-selected="true/false"` on selectable items** — Tabs, options, list items indicating selected state
- **`aria-pressed="true/false"` on toggle buttons** — Indicating pressed/unpressed state
- **`aria-checked="true/false"` on custom checkboxes/radio buttons** — Indicating checked state

### Live Regions

- **`aria-live="polite"` or `aria-live="assertive"`** — On regions with dynamic content to announce updates to screen readers
  - `polite`: announces after user finishes current action (status messages, notifications)
  - `assertive`: interrupts immediately (urgent alerts, error messages)
  - `off`: no automatic announcement (default)
- **`aria-atomic="true"` announces entire live region contents** — When updates occur, not just changes
- **`aria-relevant="additions text"` specifies changes** — Which changes trigger announcements (additions, removals, text changes)

### Modal Dialogs

- **`aria-modal="true"` on modal dialogs** — Preventing interaction with background content; does not enforce focus trap (must be implemented in JavaScript)
- **`role="dialog"` or `role="alertdialog"` on modal containers** — `alertdialog` used for modal alerts
- **`aria-label` and `aria-labelledby` on dialogs** — Providing accessible name/title
- **Focus management** — When modal opens, focus moves to first focusable element inside; when closed, returns to trigger element

### Special ARIA Usage

- **Do not use `role="presentation"` on elements with important content** — Use only on decorative elements like spacing `<div>`
- **Heading role and level** — `role="heading"` with `aria-level="2"` for non-native headings when native `<h2>` unavailable
- **`aria-current="page"` on active navigation links** — Values: `page`, `step`, `location`, `date`, `time`, `true`

### Complex ARIA Patterns

- **Tab panels marked with proper roles** — `role="tablist"`, `role="tab"`, `role="tabpanel"` with proper ARIA attributes and keyboard interactions
- **Combobox, listbox, menu patterns** — Require specific ARIA roles and keyboard interactions following WAI-ARIA Authoring Practices
- **Tree patterns** — For hierarchical content with expandable/collapsible nodes

## Screen Reader and Device Compatibility

### Multi-Device Testing

- **Test with multiple screen readers** — NVDA (Windows, free), JAWS (Windows, commercial), VoiceOver (Mac/iOS, built-in)
- **Ensure content is announced correctly** — In the order users expect; test with actual screen readers, not just automated tools
- **Test across different browsers** — Chrome, Firefox, Safari, Edge for consistent behavior

### Screen Reader Compatibility

- **Semantic structure conveyed correctly** — Headings announced as headings, lists announced as lists, form fields announced with type and state
- **Dynamic content updates announced** — Without page refresh; live regions properly convey changes
- **Focus changes announced clearly** — When focus moves to new content (dialogs, alerts, page sections)

### Keyboard Navigation Testing

- **Test with keyboard navigation** — Using Tab, Shift+Tab, arrow keys, Enter, Space, Escape to verify all functionality works
- **Ensure keyboard shortcuts don't conflict** — With screen reader or browser shortcuts
- **Verify all interactive elements reachable** — Via keyboard and properly activated with Enter/Space

### Cross-Platform Considerations

- **Avoid content relying on specific assistive technology features** — That not all AT users have; provide alternatives
- **Test on mobile devices** — With screen readers like TalkBack (Android) and VoiceOver (iOS)
- **Ensure touch gestures have keyboard alternatives** — For users who cannot use touch interfaces

## Future Compatibility

### Progressive Enhancement

- **Build core functionality without JavaScript** — Enhance with JavaScript for better user experience
- **Ensure graceful degradation** — When new features not supported by assistive technologies
- **Use feature detection** — Rather than browser detection for accessibility features

### Standards Compliance

- **Follow current web standards** — HTML5, ARIA 1.1, CSS specifications
- **Plan for emerging standards** — ARIA 1.2, new HTML features with accessibility benefits
- **Document accessibility decisions** — For future maintenance and updates