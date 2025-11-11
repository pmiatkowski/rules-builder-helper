## Test Naming and Description

- **Use descriptive, readable test names** - Write test names as complete sentences or phrases that describe the expected behavior, not implementation details (e.g., "should return a validated user when provided valid credentials")
- **Avoid redundancy in names** - Don't repeat the method/function name in the test name since the describe block already provides context
- **Use meaningful describe block hierarchy** - Organize tests into nested describe blocks that group related tests logically and describe the feature/module being tested
- **Write names for non-programmers** - Structure test names so a domain expert or business analyst could understand what behavior is being verified without reading code
- **Separate words with underscores** - Use underscores in test names for long descriptions to improve readability (e.g., `should_handle_invalid_input_gracefully`)
- **Avoid generic test names** - Never use names like "test1", "test2", or "should work" - always be specific about what functionality is under test
- **Include edge case context in name** - Specify the edge case or special condition in the test name (e.g., "should throw error when array is empty" not just "should throw error")