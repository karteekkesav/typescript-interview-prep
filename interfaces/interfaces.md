# Interfaces

## Most Asked Interview Questions

### What is an interface?

An interface describes the shape of an object.

```ts
interface User {
  id: number;
  name: string;
}
```

### Can interfaces extend other interfaces?

Yes. This is common for shared models.

```ts
interface Admin extends User {
  permissions: string[];
}
```

### Can classes implement interfaces?

Yes. `implements` checks that a class follows the interface shape.

### What is declaration merging?

Interfaces with the same name can merge into a single interface. This is one reason interfaces are often used for library and framework extension points.

## Common Gotchas

- Interfaces are erased at runtime.
- `implements` does not create runtime inheritance.
- Interfaces describe shape, not exact object identity.
