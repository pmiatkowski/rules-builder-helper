# Context Managers and Resource Management

## Using `with` Statement
- **Always use with statements for resource management** (files, connections, locks)
  - Good: `with open('file.txt') as f: data = f.read()`
  - Bad: Manual `f = open('file.txt'); f.close()`
- **The with statement ensures cleanup** even if exceptions occur

## Creating Context Managers
- **For simple cases, use @contextmanager decorator** from `contextlib`
```
from contextlib import contextmanager
@contextmanager
def managed_resource():
    resource = acquire_resource()
    try:
        yield resource
    finally:
        release_resource(resource)
```

- **For complex cases, implement __enter__() and __exit__() methods** in a class
- **__enter__() returns the resource** to manage
- **__exit__() handles cleanup** regardless of exceptions

## Best Practices
- **Keep context manager blocks focused and short**
- **Use context managers for any resource** that needs setup and cleanup
- **Multiple context managers**: `with context1() as a, context2() as b:`