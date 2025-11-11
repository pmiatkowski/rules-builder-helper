# Testing

## Test Naming Conventions
- **Test files**: `test_module.py` or `module_test.py`
- **Test classes**: `Test<FeatureName>` (e.g., `TestUserValidation`)
- **Test methods**: `test_<specific_behavior>` (e.g., `test_empty_string_returns_none`)
- **Method names describe what is being tested**

## Unit Testing Best Practices
- **Each test should test one thing only**
- **Write readable assertions** using descriptive assertion methods
  - Good: `self.assertEqual(result, expected)`, Bad: `self.assertTrue(result == expected)`
- **Use setup/teardown methods** to initialize and clean up test state
- **Test both happy paths (normal cases) and edge cases** (boundary conditions, errors)
- **Organize tests logically** using test classes or test modules

## Test Structure (Arrange-Act-Assert)
```
def test_feature():
    # Arrange: Set up test data
    user = User(name="John")

    # Act: Perform the action
    result = user.get_name()

    # Assert: Check the result
    self.assertEqual(result, "John")
```