## Code Style and Formatting

- **Use 2-space indentation consistently** - This is the Angular community standard and improves readability on most editors and GitHub
- **Use single quotes for string literals** - Use single quotes (`'`) instead of double quotes to maintain consistency with Angular community convention
- **Remove trailing whitespace and unused variables** - Use automatic formatters like Prettier to enforce these rules consistently before committing code
- **Keep lines under 100 characters** - Maintain reasonable line length for better readability and to fit on split screens during code review
- **Use meaningful, intent-revealing names** - Choose names that clearly communicate purpose; avoid abbreviations unless they are industry-standard
- **Maintain consistent naming conventions** - Use camelCase for variables, PascalCase for classes, and kebab-case for files to create predictable structure
- **Use ESLint with Angular-specific rules** - Automatically enforce coding standards and catch common mistakes during development; configure IDE to run linting on save