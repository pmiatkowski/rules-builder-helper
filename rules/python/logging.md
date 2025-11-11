# Logging

## Logging Configuration
- **Create loggers using logging.getLogger(__name__)** in each module
- **Never use print() for debugging**; use logging instead
- **Configure logging centrally** in application entry point
- **Set appropriate log levels**: DEBUG (development), INFO (production), ERROR, CRITICAL

## Log Levels (in order of severity)
- **DEBUG**: Detailed information for diagnosing problems
- **INFO**: General informational messages about program execution
- **WARNING**: Warning messages for potentially problematic situations
- **ERROR**: Error messages for serious problems
- **CRITICAL**: Critical messages for very serious problems

## Logging Best Practices
- **Use named loggers**: `logger = logging.getLogger('myapp.module')`
- **Use structured logging with key-value pairs** when possible
- **Avoid logging sensitive data** (passwords, tokens, personal information)
- **Include context in log messages**: timestamps, module names, function names
- **Use log rotation for file handlers** to prevent excessive disk usage