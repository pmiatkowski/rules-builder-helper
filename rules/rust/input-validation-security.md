## Input Validation and Security

### Data Validation
- **Rule** — Treat all external input (user data, files, network requests) as untrusted
- **Rule** — Validate and sanitize input before using it in sensitive operations
- **Rule** — Enforce strict validation to prevent injection attacks and malicious exploits
- **Rule** — Define clear contracts for function inputs and validate preconditions
- **Rule** — Implement custom types to express domain constraints at the type level (e.g., `NonZeroU32`, newtype wrappers)
- **Rule** — Use range validation, format checks, and length limits appropriate to your use case

### Safe API Design
- **Rule** — Never accept invalid input silently; fail explicitly with descriptive errors
- **Rule** — Destructors should never fail; design to prevent error conditions
- **Rule** — Constructors should be static inherent methods (e.g., `new()`, `from_str()`)
- **Rule** — Functions should validate arguments at entry; document all preconditions
- **Rule** — Use the builder pattern for constructing complex types with many optional fields
- **Rule** — Sealed traits prevent downstream implementations, protecting internal invariants
- **Rule** — Keep struct fields private; expose only necessary fields and operations