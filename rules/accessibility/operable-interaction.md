# Operable Interaction

Rules for enabling all users to navigate and interact with interface components, following WCAG 2.1 guidelines for keyboard accessibility, time management, seizure prevention, and navigation.

## Keyboard Accessibility

### Keyboard Navigation

- **All functionality must be accessible via keyboard** — Without requiring a mouse; Tab, Enter, Space, arrows, and Escape keys must operate all interactive elements
- **No keyboard trap exists** — Keyboard focus cannot be trapped; if focus enters an element, users must be able to Tab away
- **Focus order is logical and follows visual layout** — Typically left-to-right, top-to-bottom, matching source order in HTML when possible
- **Use native HTML elements** — `<button>`, `<a>`, `<input>` have built-in keyboard support rather than custom `<div>` elements requiring JavaScript

### Custom Interactive Elements

- **Custom interactive elements require proper ARIA roles** — `role="button"`, etc., with event listeners for keyboard events (`keydown`, `keyup`) in addition to click handlers
- **`tabindex="0"` makes element focusable** — In natural tab order; use sparingly and only for elements that should receive focus
- **`tabindex` with positive values should be avoided** — They override natural tab order and cause confusion; use only `tabindex="0"` or `-1`
- **`tabindex="-1"` allows programmatic focus** — Via JavaScript but excludes elements from keyboard navigation order (useful for focus management)

### Skip Links

- **Skip links placed as first focusable element** — Allow keyboard users to bypass repetitive navigation and jump to main content
- **Skip links must be visible when focused** — Show on focus, not always hidden, with sufficient contrast and clear descriptive text like "Skip to main content"
- **Skip links work with keyboard Tab only** — Not mouse, placed before all other focusable elements

### Focus Management

- **Ensure visible focus indicators** — With sufficient contrast and size (at least 2px outline) on all interactive elements during keyboard navigation
- **Focus must move programmatically to dynamic content** — When it appears (e.g., alerts, dialogs, updated search results) so screen reader users are aware of changes
- **Keyboard shortcuts must be controllable** — Single character shortcuts must provide way to turn off or remap to avoid interference with screen reader or browser shortcuts

## Time Management

### Auto-Updating Content

- **Auto-refreshing content must allow user control** — Users can pause, stop, hide, or extend time limits, except for real-time events
- **Time-limited interactions provide warnings** — Forms, sessions, games must warn before timeout and provide options to extend the limit
- **Animated content should have pause/play controls** — Carousels and auto-playing content controls accessible via keyboard
- **Warn users of inactivity timeouts** — That could result in data loss, allowing them to extend sessions without losing information

## Seizure Prevention

### Flashing Content

- **Do not use content that flashes more than 3 times per second** — In any color combination, as rapid flashing can trigger seizures
- **Avoid large flashing areas** — 25% or more of the viewport even if flashing rate is under 3/second
- **Test animated content** — With tools designed to detect potentially harmful flashing patterns
- **Provide motion-triggered content alternatives** — For users with vestibular disorders; offer pause controls for animations

## Navigable Content

### Multiple Navigation Methods

- **Provide multiple ways to locate content** — Search functionality, site map, navigation menu, breadcrumbs, or complete site index
- **Link text must be meaningful and descriptive** — Clearly indicating the link's purpose without relying on surrounding context
- **Avoid generic link text** — "Click here", "Learn more", "Read more" without context; use descriptive anchors like "Learn more about accessibility"
- **Link text should be concise but sufficient** — To describe destination or action; screen readers announce "link" before text, so don't repeat it
- **Unique links to same destination should be consolidated** — Avoid redundancy; if multiple identical links exist, differentiate them with `aria-label`

### Link Accessibility

- **Link purpose determined from text alone** — Or from link text plus programmatically determined context (surrounding paragraph, table header, etc.)
- **Use `aria-current="page"`** — On current page link in navigation menus and breadcrumbs to indicate active location to screen readers
- **Breadcrumb navigation properly marked** — Use `<nav aria-label="breadcrumb">` and ordered lists (`<ol>`) with `aria-current="page"` on current item

### Page Organization

- **Focus order visible and managed** — Focus indicator always visible, not hidden behind other elements or scrolled off-screen
- **Page title is descriptive** — Matches primary heading or clearly describes page purpose
- **Headings and labels clearly describe content** — Of the section they introduce
- **Consistent navigation patterns across pages** — Same elements appear in same relative order on each page
- **Avoid multiple consecutive separators** — Multiple `<hr>` elements used only for visual spacing without semantic purpose

## Input Modalities

### Pointer and Touch Accessibility

- **Single-pointer alternatives provided** — For complex gestures (multi-touch, long press); users must be able to perform actions with single clicks
- **Pointer cancellation** — Actions don't occur on "down" event; they occur on "up" release, allowing users to cancel by moving pointer away
- **Touch target size at least 24x24 CSS pixels** — Or 7x7mm with at least 7x7mm exclusion zone between targets for users with motor impairments
- **Motion actuation alternatives** — Functionality triggered by device motion (shake, tilt) must also be available via buttons or controls

### Button and Input Accessibility

- **Accessible name includes visible text label** — What screen reader announces must match visible text on buttons/inputs
- **Icon-only buttons require accessible labels** — Via `aria-label` (preferred), `aria-labelledby`, or semantic HTML with visible text
- **Voice command support** — For major functions on devices that support voice input