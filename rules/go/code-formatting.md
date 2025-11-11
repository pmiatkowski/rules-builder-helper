## Code Formatting

- **Use `gofmt` exclusively** — All Go code must be formatted using `gofmt` automatically; this is non-negotiable and enforces consistent styling across all projects.
- **Use `goimports` for import management** — Automatically organize and remove unused imports; apply with `goimports -w *.go` to avoid manual import management.
- **Configure your editor for automatic formatting** — Set up your IDE/editor to run `gofmt` on save; this ensures all code meets standards before committing.
- **Run `go fmt ./...` on entire packages** — Format entire packages at once to maintain consistency across all files in a project.
- **Follow standard indentation** — Use tabs for indentation (Go's default); never use spaces for indentation.
- **Keep line length reasonable** — While Go has no hard line length limit, aim to keep lines under 120 characters for readability.
- **Single-line imports for clarity** — Avoid placing multiple imports on one line; use organized import blocks.
- **Separate import groups with blank lines** — Organize imports into logical groups: standard library, third-party, internal packages.