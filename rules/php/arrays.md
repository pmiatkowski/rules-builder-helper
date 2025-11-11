## Arrays

### Array Syntax
- **Short Array Syntax** — Short array syntax `[]` MUST be used instead of `array()`
- **Multi-line Format** — Multi-line arrays MUST have each element on a new line
- **Trailing Comma** — Trailing comma after last element IS RECOMMENDED in multi-line arrays
- **Single-line Usage** — Single-line arrays MAY be used only for simple, small arrays

### Array Examples

#### Single-line (simple)
```php
$colors = ['red', 'green', 'blue'];
```

#### Multi-line with trailing comma (recommended)
```php
$config = [
    'host' => 'localhost',
    'port' => 3306,
    'user' => 'root',
];
```

#### Indexed array
```php
$items = [
    'first',
    'second',
    'third',
];
```