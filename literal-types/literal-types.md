# Literal Types

## Most Asked Interview Questions

### What are literal types?

Literal types restrict a value to exact values.

```ts
type Theme = "light" | "dark";
```

### Why are literal types useful?

They make invalid states harder to represent. They are common for statuses, modes, roles, actions, and route names.

### What is `as const`?

`as const` tells TypeScript to infer the narrowest readonly literal type.

```ts
const roles = ["admin", "user"] as const;
```

### How do literal types support discriminated unions?

A shared literal property can identify which shape a value has.

## Common Gotchas

- `let mode = "dark"` usually becomes `string`.
- `const mode = "dark"` is inferred as the literal `"dark"`.
- Literal types are compile-time only.
