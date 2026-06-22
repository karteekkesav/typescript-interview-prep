# Strings

## Most Asked Interview Questions

### How are strings typed in TypeScript?

Use the primitive `string` type.

```ts
const name: string = "Asha";
```

Prefer `string` over `String`. `String` refers to the object wrapper type and is rarely what you want.

### How do template literals help?

Template literals allow interpolation and multiline strings.

```ts
const message = `Hello, ${name}`;
```

TypeScript can also use template literal types to create strict string patterns.

### What are literal string types?

A literal type restricts a value to exact strings.

```ts
type Direction = "left" | "right";
```

This is useful for statuses, modes, actions, and API states.

### What does `|` mean in TypeScript types?

In TypeScript types, `|` means **OR**.

It is called a union type.

```ts
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
```

This means:

```text
HttpMethod can be "GET" OR "POST" OR "PUT" OR "DELETE".
```

Example:

```ts
function request(method: HttpMethod, path: string): string {
  return `${method} ${path}`;
}
```

This is allowed:

```ts
request("GET", "/users");
request("POST", "/users");
```

This is not allowed:

```ts
// request("HELLO", "/users");
```

`"HELLO"` is not part of the allowed values.

#### When do we use `|`?

Use `|` when a value can be one of multiple types or values.

Example 1: Multiple string values

```ts
type Status = "success" | "error" | "loading";

let status: Status = "success";
status = "loading";
```

Example 2: Multiple data types

```ts
type Id = string | number;

let userId: Id = 101;
userId = "user-101";
```

Example 3: Function parameter

```ts
function printId(id: string | number): void {
  console.log(id);
}

printId(101);
printId("user-101");
```

If you want to use type-specific methods, first narrow the type.

```ts
function formatId(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }

  return id.toFixed(0);
}
```

Why is narrowing needed?

- `toUpperCase()` belongs to `string`.
- `toFixed()` belongs to `number`.

Interview answer:

`|` is the union operator in TypeScript. It means a value can be one of multiple allowed types or literal values. It is commonly used for statuses, roles, HTTP methods, IDs, API results, and function parameters.

### How do you safely handle optional strings?

Use optional chaining, nullish coalescing, or explicit checks.

```ts
const label = input?.trim() ?? "default";
```

## Common Gotchas

- `""` is falsy, but it may still be a valid value.
- `toUpperCase`, `trim`, and similar methods return new strings because strings are immutable.
- `String(value)` converts a value to a string, while `new String(value)` creates an object wrapper.
