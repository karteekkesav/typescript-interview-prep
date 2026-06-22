# Classes in TypeScript

## Most Asked Interview Questions

### How does TypeScript improve JavaScript classes?

TypeScript adds typed properties, constructor parameters, access modifiers, interfaces, abstract classes, and generics.

### What are access modifiers?

- `public`: accessible everywhere.
- `private`: accessible only inside the class.
- `protected`: accessible inside the class and subclasses.

### What is constructor parameter property shorthand?

You can declare and assign class properties directly in constructor parameters.

```ts
constructor(public name: string) {}
```

### What is an abstract class?

An abstract class cannot be instantiated directly. It can define shared behavior and require subclasses to implement certain members.

### What is the difference between an interface and an abstract class?

- Interfaces describe shape only.
- Abstract classes can include implementation.

## Common Gotchas

- TypeScript `private` is mostly compile-time unless using JavaScript `#private`.
- Classes are runtime values; interfaces are erased at runtime.
- `implements` checks shape, not inheritance.
