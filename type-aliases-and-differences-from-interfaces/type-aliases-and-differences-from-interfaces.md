# Type Aliases and Differences from Interfaces

## Most Asked Interview Questions

### What is a type alias?

A type alias gives a name to a type.

```ts
type UserId = string | number;
```

Type aliases can represent objects, unions, intersections, tuples, primitives, and function types.

### How is a type alias different from an interface?

Common interview answer:

- `interface` is best for object shapes and extension.
- `type` is more flexible and can describe unions, tuples, primitives, and mapped types.
- `interface` supports declaration merging.
- `type` does not declaration-merge.

### Can both be extended?

Yes.

```ts
interface Admin extends User {}
type AdminUser = User & { role: "admin" };
```

### Which should you use?

Use the one that best communicates intent. Many teams use interfaces for public object models and type aliases for unions and utility transformations.

## Common Gotchas

- Do not say one is always better.
- Interfaces can merge unexpectedly if reused with the same name.
- Type aliases are often better for discriminated unions.
