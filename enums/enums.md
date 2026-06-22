# Enums

## Most Asked Interview Questions

### What is an enum?

An enum defines a set of named constants.

```ts
enum Direction {
  Up,
  Down
}
```

### What is the difference between numeric and string enums?

Numeric enums default to numbers. String enums use explicit string values and are usually easier to debug.

### Should you always use enums?

No. Literal union types are often simpler and generate no runtime enum object.

```ts
type Status = "pending" | "success" | "error";
```

### What is a `const enum`?

A `const enum` is inlined at compile time, but it can be tricky with build tools and published libraries.

## Common Gotchas

- Regular enums exist at runtime.
- String literal unions are often preferred for app-level status values.
- Numeric enums can allow reverse mapping.
