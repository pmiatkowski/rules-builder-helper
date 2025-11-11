## YAML Syntax & Quality

- **Use proper YAML indentation** (2 spaces, never tabs); incorrect spacing causes silent parsing errors
- **Quote string values** containing special characters or dynamic expressions; ensures proper YAML parsing
- **Use anchors and aliases** for DRY principle within single workflow file (YAML 1.1 support); reduce duplication of repeated configuration blocks
- **Validate YAML syntax** before committing; use linters or GitHub's built-in workflow validation
- **Add comments** for complex logic or non-obvious configuration; explains reasoning for future maintainers
- **Avoid merge keys** in YAML anchors (not fully supported); use reusable workflows or composite actions for composition instead
- **Keep workflow files under version control** in `.github/workflows/`; track changes and enable code review for workflow modifications