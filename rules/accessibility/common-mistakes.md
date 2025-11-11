# Common Mistakes to Avoid

Frequent accessibility pitfalls and how to prevent them, covering HTML misuse, ARIA errors, keyboard issues, and visual accessibility problems.

## Focus and Keyboard Mistakes

### Focus Management Errors

- **Do not use `outline: none` without replacement focus indicator** — Removing focus indicators breaks keyboard navigation; always provide visible alternative
- **Do not create keyboard traps** — Users must be able to Tab away from any element; implement proper focus management
- **Do not auto-focus form fields on page load without warning** — Unexpected focus changes disorient users, especially screen reader users
- **Do not have multiple `<h1>` elements without proper structure** — Use `<hgroup>` or clear heading hierarchy when multiple H1s necessary

### Tabindex Misuse

- **Do not use positive `tabindex` values** — `tabindex="1"`, `tabindex="2"`, etc. override natural tab order and cause confusion
- **Do not add `tabindex="0"` to non-interactive elements** — Only add to elements that should receive focus
- **Do not use `tabindex="-1"` on elements that should be keyboard accessible** — `-1` removes elements from tab order

## HTML and Semantic Mistakes

### Incorrect HTML Usage

- **Do not use deprecated HTML elements** — `<font>`, `<center>`, `<frame>`, `<frameset>`; use CSS for styling and semantic HTML for structure
- **Do not create invalid HTML markup** — Unclosed tags, incorrect nesting, duplicate IDs break assistive technology parsing
- **Do not use headings for visual styling** — `<h1>`-`<h6>` should be used for structure, not size/appearance
- **Do not skip heading levels** — `<h1>` to `<h3>` skipping `<h2>` breaks navigation for screen reader users

### Form Accessibility Errors

- **Do not hide labels with CSS** — Use `aria-label` or `<label>` instead of placeholders alone
- **Do not use `aria-hidden="true"` on focusable elements** — Contradictory and breaks accessibility
- **Do not use CSS `display: none` to hide labels** — Screen readers skip them; use proper label elements
- **Do not replace labels with placeholders** — Placeholders disappear when typing and don't provide persistent identification

## ARIA Implementation Mistakes

### ARIA Misuse

- **Do not overuse ARIA** — Semantic HTML is always preferable when available
- **Do not use `aria-hidden="true"` incorrectly** — Only on purely decorative elements, not interactive content
- **Do not implement `role="presentation"` on elements with important content** — Use only on decorative elements like spacing `<div>`
- **Do not use ARIA roles that conflict with HTML semantics** — `role="button"` on `<button>` element is redundant

### Dynamic Content and Live Regions

- **Do not update content without screen reader notification** — Use live regions or focus management for dynamic changes
- **Do not use `aria-live="assertive"` for non-critical updates** — Reserve for urgent alerts that interrupt users
- **Do not forget to update ARIA states dynamically** — `aria-expanded`, `aria-selected`, etc. must reflect current state

## Visual and Color Mistakes

### Color and Contrast Errors

- **Do not rely on color alone to convey information** — Use text, icons, or patterns in addition to color
- **Do not use insufficient color contrast** — Must meet 4.5:1 for normal text, 3:1 for large text
- **Do not hide important content with `background-image`** — Essential content should be in HTML, not CSS backgrounds
- **Do not use text as images** — Provide HTML text equivalent when text images are necessary

### Layout and Resizing Issues

- **Do not create horizontal scrolling at 200% zoom** — Content should reflow vertically only
- **Do not use fixed units for critical dimensions** — Use relative units (`em`, `rem`, `%`) for text and layout
- **Do not position content off-screen that should be accessible** — Techniques like `position: absolute; left: -9999px;` must be carefully implemented

## Link and Navigation Mistakes

### Link Accessibility Errors

- **Do not use generic link text** — "Click here", "Learn more", "Read more" without context
- **Do not open links in new windows/tabs without warning** — Inform users and provide control
- **Do not use `javascript:` URLs or `#` anchors** — For non-page-navigation links; use proper `href` or handle with JavaScript
- **Do not have multiple identical links to same destination** — Consolidate or differentiate with descriptive text

### Navigation Structure Issues

- **Do not change navigation behavior across pages** — Maintain consistent navigation patterns
- **Do not use multiple consecutive separators** — `<hr>` elements for visual spacing without semantic purpose
- **Do not implement drag-and-drop without keyboard alternative** — Provide accessible input methods

## Media and Content Mistakes

### Image and Media Errors

- **Do not use `alt=""` for informative images** — Only for decorative images
- **Do not use images of text as primary content** — Provide equivalent HTML text
- **Do not auto-play video/audio without user control** — Provide play/pause controls and volume controls
- **Do not rely on auto-generated captions alone** — Edit ASR captions for accuracy

### Table Accessibility Errors

- **Do not use tables for layout** — Use CSS for layout; reserve tables for data
- **Do not forget table headers** — Use `<th>` with appropriate `scope` attributes
- **Do not create complex tables without proper markup** — Use `headers` and `id` attributes for complex relationships

## JavaScript and Dynamic Content Mistakes

### Event Handling Errors

- **Do not implement click-only handlers** — Add keyboard event handlers (`keydown`, `keyup`) for custom interactive elements
- **Do not remove focus when dynamic content appears** — Move focus to new content appropriately
- **Do not change context without user action** — Page refreshes, new windows, focus changes should be user-initiated

### Component Implementation Errors

- **Do not create custom components without keyboard support** — Implement proper keyboard interactions for all custom UI elements
- **Do not forget to implement focus traps for modals** — Focus should be contained within modal while open
- **Do not ignore screen reader announcements** — Test with actual screen readers, not just automated tools

## Testing and Quality Mistakes

### Testing Insufficiencies

- **Do not rely solely on automated testing** — Manual testing and user testing essential
- **Do not test with only one screen reader** — Different screen readers have different behaviors
- **Do not skip keyboard-only testing** — Essential for mobility and visual accessibility
- **Do not ignore user feedback** — Real users with disabilities provide invaluable insights

### Documentation and Maintenance

- **Do not skip accessibility documentation** — Maintain guidelines and component documentation
- **Do not forget accessibility in regression testing** — Prevent accessibility regressions in updates
- **Do not treat accessibility as one-time task** — Ongoing commitment required for true inclusivity

## Legal and Compliance Mistakes

### Compliance Issues

- **Do not ignore accessibility laws and regulations** — ADA, Section 508, AODA, EN 301 549 have legal requirements
- **Do not assume accessibility compliance without verification** — Proper testing and documentation required
- **Do not postpone accessibility fixes** — Address accessibility issues with same priority as other bugs

### Organizational Mistakes

- **Do not assign accessibility responsibility to one person** — Team-wide ownership required
- **Do not treat accessibility as optional feature** — Essential for inclusive design and legal compliance
- **Do not forget accessibility in procurement** — Third-party tools and components must also be accessible