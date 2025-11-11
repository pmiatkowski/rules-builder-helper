# Type Hints and Annotations

## When to Use Type Hints
- **Use type hints for function parameters and return values**, especially in public APIs
- **Add type hints for module-level variables** with non-obvious types
- **Skip type hints for loop variables** or variables with obvious types from context
- **Use type hints consistently** within a project; adopt gradually in existing codebases

## Type Hint Syntax
- **Parameter hints**: `def greet(name: str) -> None:`
- **Optional types**: `from typing import Optional; value: Optional[int] = None`
- **Collections**: `from typing import List, Dict; items: List[str]`, `mapping: Dict[str, int]`
- **Union types**: `value: Union[int, str]`
- **Callable types**: `callback: Callable[[int, str], bool]`

## Type Hint Best Practices
- **Import types from typing module** for Python <3.9 (use built-in `list`, `dict` in 3.9+)
- **Avoid over-annotation**; let mypy infer simple types
- **Use typing.Annotated** for adding metadata to type hints
- **Maintain consistency** with static type checkers like `mypy`