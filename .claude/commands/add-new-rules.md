TASK: Synchronize rule definitions between the ./input and ./rules directories.

STEPS:

1. List all folders in the directory @./rules.
2. List all rule files from the directory @./input.
3. Using extended thinking and ultrathink with deep analysis compare carefuly both lists and determine which rules from @./input are missing in @./rules.
4. Display a list of the missing rules.
5. Present the user with an explicit checkbox list of the missing rules and ask which ones they would like to create. Wait for the user's explicit selection before proceeding.
6. For each rule the user selects, spawn a `rules-organizer` agent, passing the path to the corresponding rule file from the @./input folder.

NOTES:

- When checking for missing rules, exclude any rules that already exist in @./rules unless the user explicitly requests to include existing ones.
