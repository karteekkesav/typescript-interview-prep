# Utility Types

## Most Asked Interview Questions

### What are utility types?

Utility types are built-in generic types that transform existing types.

### What does `Partial<T>` do?

Makes all properties optional.

### What does `Required<T>` do?

Makes all properties required.

### What does `Readonly<T>` do?

Prevents reassignment of properties through that type.

### What do `Pick<T, K>` and `Omit<T, K>` do?

- `Pick` creates a type with selected keys.
- `Omit` creates a type without selected keys.

### What does `Record<K, V>` do?

Creates an object type with keys `K` and values `V`.

### What does `ReturnType<T>` do?

Extracts the return type of a function type.

## Common Gotchas

- Utility types are compile-time only.
- `Readonly<T>` is shallow.
- `Partial<T>` is useful for updates, not always for complete domain models.
