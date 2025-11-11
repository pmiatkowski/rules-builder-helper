## TypeScript and Code Quality

- **Use const by default** - Only use `let` when reassignment is strictly necessary; avoid `var` entirely due to function-scoped hoisting
- **Avoid the any type completely** - Use literal types, interfaces, unions, or generics to express intent and maintain type safety
- **Define explicit types** - Define types for all variables, function parameters, and return types, even when they can be inferred
- **Use intent-revealing names** - Use descriptive names like `isUserLoggedIn`, `fetchUserData()`, or `userPermissions` that communicate purpose immediately
- **Group function inputs into objects** - When there are more than two scalar arguments, group them into objects to prevent parameter order confusion
- **Use template literal strings** - Use backticks for string interpolation and multi-line strings instead of concatenation with the `+` operator
- **Apply the Rule of Three** - Extract shared logic after the third repetition to prevent premature abstraction while consolidating duplicated code
- **Use immutability patterns** - Leverage `readonly`, `Readonly<T>`, and create new object instances rather than mutating existing ones