# Component Patterns

Specific accessibility guidelines for common UI components, ensuring consistent and accessible implementation across interactive elements.

## Forms & Input Fields

### Basic Form Structure

- **Use `<label>` element associated with `<input>`** — Via `for="id"` and `id=""` attributes for proper programmatic relationship
- **Visible labels not replaced by placeholders** — Placeholders disappear when typing, confusing users about what should be entered
- **`<fieldset>` and `<legend>` for grouping related inputs** — Radio buttons, checkboxes with common legend describing the group
- **`<optgroup>` in select lists** — Grouping related options; the group label is not selectable
- **Readonly inputs marked with `readonly` attribute** — And `aria-readonly="true"` if not using HTML5 attribute

### Form Validation and Error Handling

- **Error prevention through clear field descriptions** — Format hints, and validation messages
- **Password confirmation fields must not be auto-revealed** — Require user to type or show only on demand
- **Form submission confirmation for critical actions** — Users review and confirm before data is saved
- **Search input accessible with proper label** — And submit button (not magnifying glass icon alone)

## Buttons & Links

### Button Implementation

- **Native `<button>` element preferred** — For buttons; if using `<div role="button">`, must add `tabindex="0"` and keyboard event handlers
- **Button text clearly describes action** — "Submit", "Cancel", "Delete User" not generic "Click" or "OK"
- **Icon-only buttons require accessible labels** — Via `aria-label`, not relying on icon visual alone

### Link Implementation

- **Native `<a>` element for links** — If using `<div role="link">`, must add `tabindex="0"` and click/keyboard handlers
- **Link text meaningful and descriptive** — Indicating destination or action
- **No javascript: URLs or `#` anchors** — For non-page-navigation links; use proper `href` or handle with JavaScript and appropriate ARIA role
- **External links can indicate external destination** — With icon + text or `aria-label` (e.g., "External link", with icon)

### Skip Links

- **Skip links implemented as first focusable element** — Visible on focus, with clear label
- **Skip links work with keyboard Tab key only** — Not mouse, placed before all other focusable elements

## Navigation & Menus

### Primary Navigation

- **Primary navigation in semantic `<nav>` element** — With `aria-label` if multiple `<nav>` elements present
- **Active navigation link marked with `aria-current="page"`** — For page navigation or `aria-current="true"` for other contexts
- **Mobile hamburger menu button has `aria-label="Menu"`** — And `aria-expanded="true/false"` indicating state
- **Menu expansion/collapse announced to screen readers** — When state changes

### Breadcrumb Navigation

- **Breadcrumb navigation in `<nav aria-label="breadcrumb">`** — With ordered list, last item marked `aria-current="page"`
- **Breadcrumbs use semantic list structure** — `<ol>` with `<li>` elements for proper screen reader announcement

### Dropdown Menus

- **Dropdown menus accessible by keyboard** — Arrow keys expand/collapse, Enter/Space select items, Escape closes menu
- **Menu items have proper roles** — `role="menuitem"` or use semantic HTML when possible

## Tables

### Basic Table Structure

- **Table headers marked with `<th>` element** — Data cells with `<td>`
- **`scope="col"` on column headers** — `scope="row"` on row headers associating cells with appropriate headers
- **`<caption>` element describing table purpose and content** — Placed first in table
- **Simple header structure sufficient** — Headers in first row and/or column with scope attributes for most tables

### Complex Tables

- **Complex tables with `headers` and `id` attributes** — When headers not in first row/column; each `<td>` references header IDs
- **Layout tables marked appropriately** — Use `role="presentation"` and no header markup for layout tables

## Lists

### List Implementation

- **Unordered lists in `<ul>` with `<li>` items** — Bulleted when visual appearance desired
- **Ordered lists in `<ol>` with `<li>` items** — When sequence/order matters
- **Definition lists in `<dl>` with `<dt>` (term) and `<dd>` (definition)** — Pairs for semantic relationships
- **Nested lists inside `<li>` elements** — Maintaining proper hierarchy

### List Accessibility

- **Text with bullets/dashes not formatted as true lists** — Without list markup; use list elements for content that is semantically a list
- **List items announce count to screen reader users** — "List of 5 items" when using list markup

## Modals & Dialogs

### Modal Structure

- **Modal marked with `role="dialog"` or native `<dialog>`** — And `aria-modal="true"`
- **Modal has accessible name via `aria-label`** — Or `aria-labelledby` (recommended for titled modals)
- **Modal has accessible description via `aria-describedby`** — If additional description necessary

### Modal Behavior

- **Focus moves to modal when opened** — Typically first focusable element or heading
- **Focus trapped inside modal while open** — Tab/Shift+Tab cycles through focusable elements within modal only
- **Close button always present with `aria-label`** — Describing action; Escape key also closes modal
- **Background content not focusable while modal open** — Implement with focus trap in JavaScript
- **Focus returns to trigger element when modal closes** — Button that opened it

## Carousels & Image Sliders

### Carousel Controls

- **Previous/Next buttons keyboard accessible** — With clear labels and visible focus indicators
- **Pause/Play button for auto-rotating carousels** — With `aria-label` and `aria-pressed` indicating state
- **Active slide indicator with `aria-current="true"`** — Or similar state indicating current slide

### Carousel Navigation

- **Tabbing stops on carousel** — Not tabbing through all slides; enter carousel once, arrow keys move between slides
- **Auto-rotating carousels pause when user interacts** — With page or focuses on carousel
- **Slides announced clearly when changed** — Live region announces slide number or title

## Icons & SVGs

### Icon Implementation

- **Purely decorative icons marked with `aria-hidden="true"`** — Or `alt=""` for image icons
- **Icon-only buttons have `aria-label`** — Describing the button's function (not the icon name)
- **SVG icons with text labels need no additional ARIA** — If visible text provides sufficient context

### SVG Accessibility

- **SVG in `<button>` element with `role="img"`** — And `aria-label` when SVG has semantic meaning
- **SVG `<title>` element inside SVG for tooltips** — But not primary accessible name; use `aria-label` or `aria-labelledby` instead

## Accordions & Tabs

### Accordion Implementation

- **Accordion headers marked with `<button>` or `role="button"`** — With `aria-expanded="true/false"`
- **Accordion panels with `role="region"`** — Or semantic `<article>` with `aria-labelledby` linking to header
- **Arrow keys navigate between accordion panels** — Up/Down arrows move focus between headers
- **Enter/Space expands/collapses focused panel**

### Tab Implementation

- **Tab panels with proper roles** — `role="tablist"`, `role="tab"`, `role="tabpanel"`
- **Tab buttons have `aria-selected="true/false"`** — And `aria-controls` linking to panel
- **Arrow keys navigate between tabs** — Left/Right arrows move focus between tab buttons
- **Active tab visually distinct and marked with `aria-selected="true"`**

## Tooltips & Hints

### Tooltip Accessibility

- **Tooltip content available via keyboard** — Focus reveals tooltip, not just hover
- **Tooltip marked with `role="tooltip"`** — Or visible text near form field describing expected input
- **Tooltip dismiss mechanism** — Pressing Escape closes tooltip, or clicking elsewhere dismisses
- **Tooltip announced to screen readers when appearing** — Content read or made available via live region
- **Tooltips do not obscure important content** — Or interactive elements

## Expandable/Collapsible Content

### Toggle Controls

- **Toggle buttons have `aria-expanded="true/false"`** — Indicating expanded/collapsed state
- **Content controlled by button referenced in `aria-controls`** — Attribute linking button to content ID
- **Hidden content properly hidden** — Using `hidden` attribute or CSS `display: none`; screen readers skip it
- **Content revealed dynamically announced to screen readers** — Via live regions if appropriate

## Skip Links

### Skip Link Implementation

- **First focusable element on the page is skip link** — Before navigation
- **Skip link visible only when focused** — Use CSS `position: absolute; left: -10000px;` off-screen, then `position: static;` on focus
- **Clear, descriptive text** — "Skip to main content", "Skip to search", etc.
- **Links to clearly defined target** — With consistent ID (e.g., `<main id="main-content">`)