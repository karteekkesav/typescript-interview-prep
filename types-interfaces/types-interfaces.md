# Types and Interfaces

## Most Asked Interview Questions

### What is the difference between `type` and `interface`?

Both can describe object shapes.

```ts
interface User {
  id: number;
}

type Admin = {
  id: number;
};
```

Common interview answer:

- `interface` can be declaration-merged.
- `type` can represent unions, intersections, primitives, tuples, and more.
- Both can be extended, but with different syntax.

### When should you use an interface?

Use `interface` when describing object shapes that may be extended by consumers or classes.

### When should you use a type alias?

Use `type` for unions, intersections, utility types, tuples, function types, and exact aliases.

### What are unions?

A union means a value can be one of several types.

```ts
type Status = "success" | "error";
```

### What are intersections?

An intersection combines multiple types into one.

```ts
type AdminUser = User & { role: "admin" };
```

### What are type guards?

Type guards narrow a broad type into a more specific type.

Common tools:

- `typeof`
- `instanceof`
- `in`
- custom predicates like `value is User`

## Common Gotchas

- A union means "one of these", not "all of these".
- An intersection means the value must satisfy all combined types.
- Type assertions do not change runtime values.
