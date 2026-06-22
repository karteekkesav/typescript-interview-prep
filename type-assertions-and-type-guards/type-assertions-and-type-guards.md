# Type Assertions and Type Guards

## Most Asked Interview Questions

### What is a type assertion?

A type assertion tells TypeScript to treat a value as a specific type.

```ts
const input = value as string;
```

It does not change the runtime value.

### When should you use assertions?

Use assertions when you know more than TypeScript can infer, such as DOM queries or parsed external data after validation.

### What is a type guard?

A type guard narrows a type through a runtime check.

Common type guards:

- `typeof`
- `instanceof`
- `in`
- custom predicates

### What is a custom type predicate?

```ts
function isUser(value: unknown): value is User {
  return typeof value === "object" && value !== null && "id" in value;
}
```

## Common Gotchas

- Assertions can hide bugs if the value is not really that type.
- Prefer narrowing with guards when possible.
- Runtime checks are needed for external data.
