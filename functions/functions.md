# Functions

## Most Asked Interview Questions

### How do you type function parameters and return values?

Add types to parameters and a return type after the parameter list.

```ts
function add(a: number, b: number): number {
  return a + b;
}
```

TypeScript can infer return types, but explicit return types are useful for public APIs and interview clarity.

### How do optional and default parameters work?

Optional parameters use `?`. Default parameters provide a fallback.

```ts
function greet(name = "Guest"): string {
  return `Hello, ${name}`;
}
```

Optional parameters must come after required parameters.

### How do you type callbacks?

Use a function type.

```ts
function runTask(callback: () => void): void {
  callback();
}
```

### What are function overloads?

Overloads define multiple call signatures for one implementation.

They are useful when the return type depends on the argument types.

### What is `void`?

`void` means the function does not return a meaningful value.

## Common Gotchas

- `void` is different from `undefined`.
- Optional parameters can be `undefined`.
- Overload implementation must handle all declared overload signatures.
