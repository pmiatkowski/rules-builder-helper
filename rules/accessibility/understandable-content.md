# Understandable Content

Rules for making information and interface operation predictable and comprehensible, following WCAG 2.1 guidelines for readable content, predictable behavior, and input assistance.

## Readable Content

### Language and Text

- **Text language clearly identified** — Use `lang` attribute on `<html>` or specific elements to enable screen readers to pronounce words correctly
- **Use clear, plain language** — Avoid jargon, complex sentence structure, and idioms unfamiliar to users with cognitive disabilities
- **Abbreviations and acronyms explained** — On first use (e.g., "Web Content Accessibility Guidelines (WCAG)") or marked with `<abbr title="expanded form">`
- **Unusual words, pronunciations, and definitions clarified** — Using surrounding text, definitions, glossaries, or semantic HTML
- **Avoid images of text as primary content** — If necessary, provide same text in HTML format and use equivalent alt text

### Text Resizing and Readability

- **Support text resizing up to 200%** — Using relative units (`em`, `rem`, `%`) instead of fixed pixels for fonts and layout elements
- **Content remains functional when resized** — No loss of functionality or readability at increased text sizes
- **Line length and spacing optimized** — Ensure comfortable reading at various text sizes

## Predictable Content

### Consistent Navigation

- **Consistent navigation patterns across pages** — Headers, footers, and main navigation appear in same location with same relative order
- **Consistent component behavior** — Buttons, links, forms behave predictably; clicking a button always performs the same action
- **Consistent identification of components** — Same icons, labels, or patterns mean the same thing across pages

### User Control and Predictability

- **Unexpected changes announced and controllable** — Page behavior doesn't change automatically (new windows opening, form submission on selection) without user awareness or control
- **Links do not open new windows or tabs without warning** — If they must, use `rel="noopener noreferrer"` and notify users via aria-label or text
- **Form submission does not cause unexpected context change** — New page loads should not happen without user confirmation or clear warning

## Input Assistance (Forms & Error Prevention)

### Form Labels and Identification

- **Form labels are visible and permanent** — Not replaced by placeholders; placeholders can supplement but never replace labels
- **Form fields clearly marked as required** — With both visible indicator (asterisk, "required" text) and `aria-required="true"` or HTML5 `required` attribute
- **Form field descriptions and hints provided** — Via `aria-describedby` or text near fields explaining expected format or content
- **Submit button clearly labeled** — Describing the action (e.g., "Submit Order", "Save Changes") not generic "OK" or "Send"

### Error Handling and Validation

- **Error identification** — When form submission fails, errors are clearly identified and described to the user at the top of the form and inline with fields
- **Error messages linked to fields** — Using `aria-describedby` on the input field pointing to error message container with unique `id`
- **Mark invalid fields with `aria-invalid="true"`** — So screen readers announce the invalid state; remove when error is resolved
- **Visible error messages appear near the field** — That caused the error, not just at the top of the form
- **Error messages are specific and actionable** — Explaining what went wrong and how to fix it (e.g., "Enter email in format: name@example.com")

### Input Support and Help

- **Helpful input mechanisms** — Suggestions for corrections, format masks, autocomplete suggestions help users enter data correctly
- **Form field data suggestions accessible via keyboard** — Not requiring mouse interaction
- **Search input accessible** — With proper label and submit button (not magnifying glass icon alone)

### Confirmation and Error Prevention

- **Confirmation available for important actions** — Like deletion; users can review, correct, and confirm before data is permanently changed
- **Reverse/undo options** — For submitted data or important transactions when possible
- **Data persistence during errors** — User data not lost when validation errors occur

## Additional Understandable Features

### Content Organization

- **Clear section headings** — That accurately describe content below them
- **Logical content flow** — Information presented in sequence that makes sense when read aloud
- **Consistent terminology** — Same terms used throughout application for same concepts

### Instructions and Help

- **Instructions provided when needed** — Clear, step-by-step guidance for complex tasks
- **Help context-sensitive** — Available when users might need additional guidance
- **Examples and illustrations** — When helpful for understanding complex concepts

### Error Recovery

- **Clear error messages** — That explain what happened and how to fix it
- **Easy error correction** — Users can return to form fields to fix errors without starting over
- **Confirmation prompts** — For destructive actions or irreversible changes