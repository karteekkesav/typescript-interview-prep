# Type Inference

## Most Asked Interview Questions

### What is type inference?

Type inference means TypeScript can figure out a type without an explicit annotation.

```ts
const count = 10;
```

TypeScript infers `count` as `number`.

In simple words:

```text
You do not always need to tell TypeScript the type.
TypeScript can often understand it from the assigned value.
```

Example:

```ts
const userName = "Asha";
```

You did not write this:

```ts
const userName: string = "Asha";
```

But TypeScript still knows `userName` is a string.

So this is allowed:

```ts
userName.toUpperCase();
```

And this is blocked:

```ts
// userName.toFixed();
```

Because `toFixed` belongs to numbers, not strings.

### When should you rely on inference?

Rely on inference for obvious local values.

Add explicit types for:

- Function parameters.
- Public return types.
- Complex objects.
- API boundaries.

### Why is type inference useful?

It helps you avoid writing unnecessary types while still getting type safety.

Without inference, code becomes repetitive:

```ts
const price: number = 100;
const productName: string = "Keyboard";
const isAvailable: boolean = true;
```

With inference, this is enough:

```ts
const price = 100;
const productName = "Keyboard";
const isAvailable = true;
```

TypeScript still knows:

- `price` is `number`
- `productName` is `string`
- `isAvailable` is `boolean`

Interview answer:

Type inference makes TypeScript code shorter and cleaner without losing type checking.

### Realtime Project Use Case 1: Array Methods

Type inference is very useful with `map`, `filter`, `find`, and `reduce`.

```ts
const products = [
  { id: 1, name: "Keyboard", price: 1200 },
  { id: 2, name: "Mouse", price: 700 }
];

const productNames = products.map((product) => product.name);
```

You do not need to write the type of `product`.

TypeScript understands that each `product` has:

- `id`
- `name`
- `price`

It also understands that `productNames` is `string[]`.

This helps in real projects when displaying lists, filtering search results, or transforming API data.

### Realtime Project Use Case 2: Function Return Types

TypeScript can infer a function's return type.

```ts
function calculateDiscount(price: number, discountPercent: number) {
  return price - (price * discountPercent) / 100;
}
```

TypeScript infers the return type as `number`.

But for public/shared functions, it is often better to write the return type explicitly:

```ts
function calculateDiscount(price: number, discountPercent: number): number {
  return price - (price * discountPercent) / 100;
}
```

Interview tip:

Use inference for simple local logic. Use explicit return types for public functions, services, helpers, and APIs.

### Realtime Project Use Case 3: API Data Transformation

Imagine an API returns user data and you transform it for the UI.

```ts
type ApiUser = {
  id: number;
  firstName: string;
  lastName: string;
  isActive: boolean;
};

const users: ApiUser[] = [
  { id: 1, firstName: "Asha", lastName: "Sharma", isActive: true },
  { id: 2, firstName: "Ravi", lastName: "Kumar", isActive: false }
];

const activeUsers = users
  .filter((user) => user.isActive)
  .map((user) => ({
    id: user.id,
    fullName: `${user.firstName} ${user.lastName}`
  }));
```

TypeScript infers that `activeUsers` is an array of objects with:

```ts
{
  id: number;
  fullName: string;
}
```

You get autocomplete and type safety without manually writing every intermediate type.

#### How is `map` returning an object here?

In this code:

```ts
const activeUsers = users
  .filter((user) => user.isActive)
  .map((user) => ({
    id: user.id,
    fullName: `${user.firstName} ${user.lastName}`
  }));
```

`map` runs once for every active user and returns a new array.

Inside `map`, this part creates and returns a new object:

```ts
({
  id: user.id,
  fullName: `${user.firstName} ${user.lastName}`
})
```

The parentheses are important.

This arrow function:

```ts
(user) => ({
  id: user.id,
  fullName: `${user.firstName} ${user.lastName}`
})
```

means:

```text
Take one user and immediately return this object.
```

If the input is:

```ts
const users = [
  { id: 1, firstName: "Asha", lastName: "Sharma", isActive: true },
  { id: 2, firstName: "Ravi", lastName: "Kumar", isActive: false },
  { id: 3, firstName: "Mira", lastName: "Patel", isActive: true }
];
```

After `filter`, only active users remain:

```ts
[
  { id: 1, firstName: "Asha", lastName: "Sharma", isActive: true },
  { id: 3, firstName: "Mira", lastName: "Patel", isActive: true }
]
```

Then `map` converts each user into a new object:

```ts
[
  { id: 1, fullName: "Asha Sharma" },
  { id: 3, fullName: "Mira Patel" }
]
```

The short form:

```ts
.map((user) => ({
  id: user.id,
  fullName: `${user.firstName} ${user.lastName}`
}))
```

is the same as this longer form:

```ts
.map((user) => {
  return {
    id: user.id,
    fullName: `${user.firstName} ${user.lastName}`
  };
})
```

Important:

```ts
(user) => ({ id: user.id })
```

returns an object.

But this:

```ts
(user) => { id: user.id }
```

does not return an object. JavaScript treats `{}` as a function body, not an object.

That is why we wrap the object in parentheses:

```ts
({ id: user.id })
```

Interview answer:

`map` creates a new array by returning one new value for each item. In this case, each returned value is an object containing `id` and `fullName`.

### Realtime Project Use Case 4: Config Objects

Type inference helps with configuration objects.

```ts
const appConfig = {
  apiBaseUrl: "https://api.example.com",
  retryCount: 3,
  enableLogging: true
};
```

TypeScript infers:

- `apiBaseUrl` as `string`
- `retryCount` as `number`
- `enableLogging` as `boolean`

If someone tries to use `retryCount` like a string, TypeScript can catch it.

### Realtime Project Use Case 5: Literal Inference with `as const`

Sometimes you want exact values, not general strings.

```ts
const roles = ["admin", "editor", "viewer"] as const;

type Role = (typeof roles)[number];
```

Now `Role` becomes:

```ts
type Role = "admin" | "editor" | "viewer";
```

This is useful for:

- User roles
- Button variants
- Status values
- Route names
- Permission names

### When should you not rely only on inference?

Do not rely only on inference when the code is a boundary.

Use explicit types for:

- Function parameters
- API request/response data
- Database models
- Reusable shared functions
- Complex state objects
- Values exported from a module

Example:

```ts
function createUser(name: string, age: number): User {
  return {
    name,
    age
  };
}
```

Here, writing `: User` makes the function contract clear.

### What is contextual typing?

Contextual typing happens when TypeScript infers a type from usage context, such as callback parameters.

Example:

```ts
const numbers = [1, 2, 3];

numbers.map((number) => number * 2);
```

TypeScript knows `number` is a `number` because `numbers` is a `number[]`.

### What is literal inference?

`const` values can be inferred as exact literals.

```ts
const status = "success";
```

The type is `"success"`, not just `string`.

But with `let`:

```ts
let status = "success";
```

The type is usually `string`, because `let` can be reassigned later.

## Interview Summary

- Type inference means TypeScript understands types automatically from values and usage.
- It reduces unnecessary type annotations.
- It is helpful in array transformations, config objects, API data mapping, and callback functions.
- Use inference for obvious local values.
- Use explicit types for function parameters, API boundaries, shared functions, and complex objects.

## Common Gotchas

- `let status = "success"` is usually inferred as `string`.
- Empty arrays may infer as `never[]` in strict contexts.
- Inference helps, but function parameters usually need annotations.
