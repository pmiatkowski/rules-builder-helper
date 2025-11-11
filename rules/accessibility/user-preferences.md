# User Preferences

Rules for respecting user settings and device preferences, following WCAG 2.1 guidelines for motion preferences, color schemes, and high contrast mode compatibility.

## Motion & Animation Preferences

### Reduced Motion Support

- **Respect `prefers-reduced-motion` media query** — Remove or reduce animations for users who've set OS preference
```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; }
}
```
- **Non-essential animations removed** — For users with vestibular disorders, ADHD, or motion sensitivity
- **Essential animations retained** — Progress indicators, transitions for navigation even with reduced motion
- **Animations triggered by user interaction** — Must also respect motion preferences

### Motion Implementation

- **Provide animation controls** — Play/pause buttons for auto-playing content
- **Use CSS `animation-play-state`** — To pause animations when `prefers-reduced-motion: reduce`
- **Avoid parallax scrolling effects** — When reduced motion preference is detected
- **Implement smooth scrolling carefully** — Provide option to disable for motion-sensitive users

## Color & Contrast Preferences

### Color Scheme Support

- **Respect `prefers-color-scheme` media query** — Support light/dark mode preferences
```css
@media (prefers-color-scheme: dark) {
  /* Dark mode styles */
}
```
- **Provide manual theme switcher** — In addition to respecting OS preference
- **Maintain contrast in all themes** — Ensure WCAG contrast requirements met in both light and dark modes
- **Test color combinations thoroughly** — Across different user preferences and settings

### Enhanced Contrast Support

- **Respect `prefers-contrast` media query** — For users preferring higher contrast
```css
@media (prefers-contrast: more) {
  /* Higher contrast styles */
}
```
- **Increase border thickness** — When high contrast preference detected
- **Use bolder font weights** — For better text visibility when needed
- **Provide high contrast theme option** — Beyond system preference when possible

## High Contrast Mode Compatibility

### Windows High Contrast Mode

- **Content visible and functional in Windows High Contrast mode** — Borders, text remain visible
- **Use system colors in high contrast mode** — With CSS `forced-colors` media query
```css
@media (forced-colors: active) {
  /* High contrast mode styles */
}
```
- **Background images not essential for understanding content** — Serve content via text/elements visible in high contrast
- **Maintain visible focus indicators** — Even in high contrast mode

### High Contrast Implementation

- **Test with Windows High Contrast Mode** — Enabled in Windows accessibility settings
- **Ensure custom styles don't override system colors** — Use `forced-color-adjust: none` carefully
- **Provide sufficient border indicators** — When colors may be overridden by system
- **Maintain content hierarchy through structure** — Not just visual styling

## Text Customization Support

### Text Scaling and Spacing

- **Support user text size preferences** — Use relative units (`em`, `rem`, `%`) for font sizes
- **Allow text spacing adjustments** — Ensure content remains readable when users modify letter/word spacing
- **Test content at 200% zoom** — Ensure no loss of functionality or readability
- **Maintain line length and spacing** — At various text sizes for comfortable reading

### Font and Typography Preferences

- **Respect user font preferences** — Allow system fonts to be used when possible
- **Ensure font fallbacks work well** — Provide alternatives for different user preferences
- **Test with dyslexia-friendly fonts** — When users specify such preferences
- **Maintain readability across font choices** — Ensure contrast and spacing remain adequate

## Accessibility Mode Support

### Screen Reader Optimization

- **Detect screen reader usage carefully** — Don't rely on detection alone for accessibility
- **Provide enhanced mode for screen readers** — When appropriate and desired
- **Maintain functionality regardless of AT detection** — Ensure all users have full access
- **Test with multiple assistive technologies** — Beyond screen readers

### Keyboard and Input Preferences

- **Respect keyboard navigation preferences** — Provide clear focus indicators
- **Support alternative input methods** — Voice navigation, switch devices, eye tracking
- **Implement sticky keys and filter keys support** — For users with motor impairments
- **Provide customization options** — For keyboard shortcuts and input methods

## Device and Platform Preferences

### Mobile Device Considerations

- **Respect device orientation preferences** — Ensure content works in both portrait and landscape
- **Support platform-specific accessibility features** — VoiceOver, TalkBack, Switch Control
- **Optimize touch target sizes** — According to platform guidelines
- **Consider platform color schemes** — iOS dark mode, Android night mode

### Cross-Platform Consistency

- **Maintain accessibility across platforms** — Windows, macOS, iOS, Android
- **Test with platform-specific assistive technologies** — NVDA, JAWS, VoiceOver, TalkBack
- **Respect platform accessibility APIs** — When implementing custom components
- **Ensure consistent keyboard behavior** — Across different operating systems

## Implementation Best Practices

### Progressive Enhancement

- **Build core functionality without preferences** — Enhance with preference detection
- **Provide fallbacks for unsupported preferences** — Graceful degradation when preferences not available
- **Test preference detection across browsers** — Ensure consistent behavior
- **Document preference support** — For development team reference

### Testing and Validation

- **Test with actual user preferences** — Not just simulation tools
- **Include users with various preferences** — In testing process
- **Validate preference implementation** — With accessibility tools and real users
- **Monitor preference usage patterns** — To inform future improvements

### User Control and Customization

- **Provide clear preference controls** — When offering site-specific customization
- **Allow users to override automatic preferences** — When desired
- **Save user preferences locally** — Where appropriate and with consent
- **Provide easy preference reset** — Allow users to return to defaults