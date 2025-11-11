## Browser and Device Emulation

- **Cross-Browser Testing** — Test across all supported browsers (Chromium, Firefox, WebKit) via the `projects` configuration.
- **Use Device Emulation** — Use `devices` preset for mobile/tablet testing to emulate specific device characteristics (viewport, user agent, touch events).
- **Configure Viewport Sizes** — Explicitly define viewport sizes for responsive testing; use `use: { viewport: { width: 1920, height: 1080 } }`.
- **Simulate Real Conditions** — Use `slowMo` for slowing down test execution to observe interactions; use `offline: true` to simulate disconnection.
- **Configure Locale and Timezone** — Configure `locale` and `timezoneId` for internationalization testing without modifying system settings.