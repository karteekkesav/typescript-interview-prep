# Promises and Async/Await

## Most Asked Interview Questions

### How do you type a Promise?

Use `Promise<T>`, where `T` is the resolved value type.

```ts
async function getUserName(): Promise<string> {
  return "Asha";
}
```

### What does an async function return?

Every `async` function returns a `Promise`, even if you return a plain value.

```ts
async function getNumber(): Promise<number> {
  return 10;
}
```

### How should errors be handled?

Use `try/catch` with `async/await`, or `.catch` with promise chains.

### How do you run async operations in parallel?

Use `Promise.all` when all operations are independent and all must succeed.

```ts
const [user, orders] = await Promise.all([fetchUser(), fetchOrders()]);
```

### What is the difference between `Promise.all` and `Promise.allSettled`?

- `Promise.all` rejects immediately if one promise rejects.
- `Promise.allSettled` waits for all promises and returns each result status.

## Common Gotchas

- Forgetting `await` means you are working with a `Promise`, not the resolved value.
- `Array.map(async ...)` returns an array of promises, so use `Promise.all`.
- Catch blocks receive `unknown` in strict TypeScript patterns.
