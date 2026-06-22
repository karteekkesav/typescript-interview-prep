# Objects

## Most Asked Interview Questions

### How do you type an object?

Use an inline object type, interface, or type alias.

```ts
const user: { id: number; name: string } = {
  id: 1,
  name: "Asha"
};
```

For reusable shapes, prefer an interface or type alias.

### What are optional properties?

Use `?` when a property may be missing.

```ts
type User = {
  id: number;
  email?: string;
};
```

When reading an optional property, TypeScript treats it as possibly `undefined`.

### What are readonly properties?

Use `readonly` to prevent reassignment through that type.

```ts
type User = {
  readonly id: number;
};
```

### How do you type dynamic object keys?

Use `Record<K, V>` or an index signature.

```ts
const scores: Record<string, number> = {
  asha: 95
};
```

## Common Gotchas

- `object` only means a non-primitive value; it does not describe useful properties.
- Optional properties require checks before direct use.
- `readonly` is compile-time protection, not runtime immutability.
