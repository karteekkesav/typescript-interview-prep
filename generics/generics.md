# Generics

## Most Asked Interview Questions

### What are generics?

Generics let you write reusable code while preserving type information.

```ts
function identity<T>(value: T): T {
  return value;
}
```

If you pass a string, it returns a string. If you pass a number, it returns a number.

### Why not use `any`?

`any` removes type safety. Generics keep the relationship between input and output.

### What are generic constraints?

Constraints limit what types are allowed.

```ts
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}
```

### What is `keyof` used for?

`keyof` creates a union of an object type's keys.

```ts
function getValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
```

This is a very common interview pattern.

## Common Gotchas

- Generics are erased at runtime.
- Use constraints when you need to access properties on a generic value.
- Generic type parameters should describe relationships between values.
