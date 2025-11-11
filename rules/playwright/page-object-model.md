## Page Object Model and Code Organization

- **Encapsulate Page Logic** — Create separate page object classes/files representing each page or component, encapsulating locators and user interactions.
- **Separate Concerns** — Store UI element locators and interactions in page object classes, keeping test logic distinct from UI details.
- **Create Reusable Action Methods** — Define methods in page objects for common actions (e.g., `login()`, `fillForm()`) rather than repeating locator interactions across tests.
- **Single Responsibility Principle** — Each page object should represent a single logical page or component; split large pages into smaller components.
- **Constructor Pattern with Page Parameter** — Initialize page objects with a `page` parameter in the constructor to enable dynamic locator resolution.