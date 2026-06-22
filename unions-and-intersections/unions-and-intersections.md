# Unions and Intersections

## Most Asked Interview Questions

### What is a union type?

A union means a value can be one of multiple types.

```ts
type Id = string | number;
```

Use narrowing before calling type-specific methods.

### What is an intersection type?

An intersection combines multiple types into one.

```ts
type Admin = User & PermissionSet;
```

The value must satisfy all parts.

### What is a discriminated union?

A discriminated union uses a shared literal field to safely narrow related object shapes.

```ts
type Result =
  | { status: "success"; data: string }
  | { status: "error"; message: string };
```

### Why are discriminated unions common in interviews?

They show that you can model state safely and handle every case clearly.

## Common Gotchas

- A union gives access only to properties common to all members until narrowed.
- Intersections can produce impossible types if combined incorrectly.
- Always handle every case in discriminated unions.
