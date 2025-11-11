# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Rule Set Builder** CLI tool that allows users to create custom coding standards bundles by selecting from a comprehensive library of industry coding standards across multiple frameworks and languages.

The tool discovers available rule categories from the `rules/` directory, prompts users to select which ones they want, and generates a compiled rule set in the `output/` directory with an auto-generated index.

## Architecture

### Core Components

**build-rules.ts** - Main entry point that orchestrates the entire workflow:

1. `discoverRules()` - Scans `rules/` directory to find all available rule categories (each subdirectory = one category)
2. `promptSetName()` - Collects user input and converts to kebab-case
3. `promptRuleSelection()` - Interactive checkbox UI for rule selection
4. `copyRules()` - Recursively copies selected rule directories to output location
5. `generateIndex()` - Parses each rule's `index.md` to extract title and description, then builds master index file

### Directory Structure

```
.
├── build-rules.ts          # Main CLI script
├── rules/                  # Source rule library (30+ categories)
│   ├── angular/
│   ├── react/
│   ├── nextjs/
│   ├── playwright/
│   ├── typescript-organization/
│   ├── rxjs-ngrx/
│   └── ... (many more)
└── output/                 # Generated rule sets (git-ignored)
    └── {set-name}/
        ├── index.md        # Auto-generated master index
        └── {rule-dirs}/    # Copied rule content
```

### Rule Structure Expectations

Each rule category directory must contain an `index.md` with this structure:

```markdown
# Title of Rule Category

First paragraph after title becomes the description in master index.

...rest of content...
```

The `generateIndex()` function parses these files to extract:

- **Title**: Content of first H1 heading (line starting with `#`)
- **Description**: First non-empty, non-heading line after the title

## Commands

### Development

```bash
npm install          # Install dependencies
npm start            # Run the CLI tool interactively
tsx build-rules.ts   # Alternative way to run (if tsx installed globally)
```

### TypeScript

- Uses ES modules (`"type": "module"` in package.json)
- Target: ES2022
- Module resolution: Node

## Key Implementation Details

### Kebab-case Conversion

User input for set names is normalized via `toKebabCase()`:

- Replaces all non-alphanumeric characters with hyphens
- Converts to lowercase
- Strips leading/trailing hyphens

Example: "My Awesome Set!" → "my-awesome-set"

### Index Generation Logic

The `generateIndex()` function (build-rules.ts:54-90) handles parsing robustly:

- Iterates through selected rules
- Reads each rule's `index.md`
- Extracts title from first `#` line
- Finds description by scanning lines after title for first non-empty, non-heading content
- Logs warnings (doesn't crash) if `index.md` is missing or malformed
- Builds master index with format: `- [Title](./rule-dir/index.md) - Description`

### Error Handling

- Throws error if `rules/` directory doesn't exist
- Logs warnings for missing/malformed rule index files
- Gracefully exits if no rules selected

## Adding New Rules

To add a new rule category:

1. Create directory under `rules/{category-name}/`
2. Add `index.md` with proper H1 title and description paragraph
3. Add additional markdown files as needed
4. Script will automatically discover it on next run
