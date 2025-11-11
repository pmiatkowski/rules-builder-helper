# Perceivable Content

Rules for ensuring all users can perceive information through different sensory channels, following WCAG 2.1 guidelines for text alternatives, media content, structure, and visual distinguishability.

## Text Alternatives

### Image Alt Text

- **Every `<img>` must have an `alt` attribute** — Without exception, even empty for decorative images (`alt=""`) to prevent screen readers from reading filenames
- **Describe information, not the picture** — Focus on conveying the content's meaning rather than describing visual appearance
- **Decorative images use empty alt text** (`alt=""`) to hide them from screen readers and reduce unnecessary announcements
- **Informative images require descriptive alt text** — Conveys all information the image communicates; images with text should repeat the text verbatim
- **Active images need descriptive alt text** — Links/buttons explain where the link goes or what the button does, not just identifying the image type
- **Keep alt text concise but sufficient** — Typically under 100-125 characters, providing enough context for screen reader users to understand purpose and content
- **Complex images provide brief summary** — Charts, graphs, infographics get brief alt text with link to longer text description elsewhere on the page

### SVG Graphics

- **SVG graphics require accessible labels** — Use `aria-label`, `aria-labelledby`, or `<title>` elements to provide accessible names
- **SVG in buttons need proper roles** — Use `role="img"` with `aria-label` when SVG has semantic meaning

## Media Accessibility

### Video Content

- **Pre-recorded video with audio requires captions and transcripts** — Serves deaf/hard-of-hearing users and those unable to play audio
- **Live video requires synchronized captions** — Real-time captions for users who cannot hear audio
- **Captions must be synchronized with audio** — Appear at approximately the same time the audio is available
- **Caption content must be equivalent to spoken words** — Including speaker identification and important sounds (music, laughter, ambient noise)
- **Video-only content requires transcript or audio description** — So blind users can access visual information

### Audio Content

- **Pre-recorded audio-only content requires text transcript** — For deaf and hard-of-hearing users, or use audio description track instead
- **Transcripts include visual information descriptions** — On-screen text, scene descriptions for blind and low-vision users
- **Avoid relying on auto-generated captions alone** — ASR is only ~80% accurate and must be edited for accessibility compliance
- **Interactive transcripts highlight phrases as spoken** — Allow users to jump to specific video sections by clicking transcript text

## Content Structure

### Semantic HTML

- **Use semantic HTML elements** — `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>` establish meaningful content relationships
- **Never use HTML elements for visual styling alone** — Always use elements that match their intended semantic meaning
- **Information and relationships must be clear programmatically** — So assistive technologies can determine connections between content elements
- **Use native HTML semantic elements before ARIA** — Native elements have built-in accessibility features and keyboard behaviors

### Language Identification

- **Define document language** — Use `<html lang="en">` or appropriate language code for proper screen reader pronunciation
- **Mark inline foreign phrases** — Use `lang` attribute on `<span>` or containers to switch screen reader language temporarily

### Headings

- **Headings accurately describe content below them** — Use heading hierarchy (`<h1>` to `<h6>`) to organize content logically
- **Maintain hierarchical heading structure** — No skipping levels (no jumping from `<h2>` to `<h4>`), screen reader users rely on heading levels for navigation
- **Use `<h1>` once per page** — As the main title; if using multiple `<h1>` elements, group related headings using `<hgroup>`

### Forms and Tables

- **Form labels programmatically associated with inputs** — Use `<label for="id">` matching `<input id="">`, or `aria-label`/`aria-labelledby` when labels aren't visible
- **Table headers identified with `<th>` elements** — Use `scope="col"` or `scope="row"` attributes to relate cells to appropriate headers
- **List markup using proper elements** — `<ul>`, `<ol>`, `<li>` for actual lists, not text with dashes or numbers
- **Definition lists for paired terms** — Use `<dl>`, `<dt>`, `<dd>` for terms and descriptions to convey semantic relationships

## Visual Distinguishability

### Color Contrast

- **Minimum color contrast of 4.5:1 for body text** — And 3:1 for large text (18pt+, 14pt bold+, or 24px+, 19px bold+) between text and background
- **Enhanced contrast of 7:1 for body text** — And 4.5:1 for large text recommended for AAA compliance and improved readability
- **Non-text elements require 3:1 contrast** — Icons, UI components, graphics against adjacent colors on all sides

### Color Usage

- **Color must not be the only means of conveying information** — Use text, patterns, icons, or other visual indicators alongside color
- **Respect user color preferences** — Support `prefers-contrast` and `prefers-color-scheme` media queries

### Focus Indicators

- **Do not remove keyboard focus indicators** — Instead, style them to match branding while maintaining visibility
- **Focus indicators must have at least 3:1 contrast** — With surrounding background and be clearly visible when navigating with Tab key

### Content Resizing and Reflow

- **Content must be readable without two-dimensional scrolling** — At 200% zoom; horizontal scrolling should not be required for vertical content
- **Text can be resized up to 200%** — Without losing content or functionality (except captions and images of text)
- **Responsive design ensures content reflows** — At 320px viewport width for vertical scrolling without horizontal scroll
- **User-controlled text spacing** — Must not cause loss of content when users adjust line height, letter spacing, or paragraph spacing
- **Content must remain visible during hover/focus** — Revealed content must be dismissible and not obscure other interactive elements