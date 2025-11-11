# Spec File Organization

## File Naming Convention
- **Match the source file** — Name spec files matching the component/service: component-name.component.spec.ts, service-name.service.spec.ts
- **Keep co-located** — Keep spec files in the same directory as the file being tested for easy navigation

## Spec File Structure
- **Import utilities at top** — Import all required testing utilities, components, services, and dependencies at the top
- **Define test data after imports** — Define shared test data and factory functions after imports
- **Organize by functionality** — Organize test suites by component/class functionality using nested describe() blocks
- **Single responsibility** — Keep spec files focused on a single component or service; avoid mixing tests for different units