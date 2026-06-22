# Arrays

## Most Asked Interview Questions

### How do you type an array in TypeScript?

Use either `T[]` or `Array<T>`.

```ts
const scores: number[] = [90, 85, 100];
const names: Array<string> = ["Asha", "Ravi"];
```

Both are equivalent. `T[]` is more common for simple arrays, while `Array<T>` can be clearer with nested generics.

### How do you type an array with multiple value types?

Use a union type.

```ts
const values: Array<string | number> = ["id", 101];
```

This means every item must be either a `string` or a `number`.

### What is the difference between an array and a tuple?

An array is used when you have a list of similar values.

A tuple is used when you have a fixed structure where each position has a specific meaning and type.

```ts
const numbers: number[] = [1, 2, 3];
const user: [number, string] = [1, "Asha"];
```

In this tuple:

```ts
const user: [number, string] = [1, "Asha"];
```

TypeScript understands:

- index `0` must be a `number`
- index `1` must be a `string`
- the tuple should follow this exact order

This is valid:

```ts
const user: [number, string] = [1, "Asha"];
```

This is not valid:

```ts
// const invalidUser: [number, string] = ["Asha", 1];
```

The order is wrong. A tuple is position-based.

#### Array vs Tuple

| Feature | Array | Tuple |
| --- | --- | --- |
| Length | Usually variable | Usually fixed |
| Type pattern | Same type repeated | Different types at fixed positions |
| Best for | Lists of items | Structured data |
| Example | `number[]` | `[number, string]` |

#### Array Example

Use an array when all items represent the same kind of value.

```ts
const scores: number[] = [90, 85, 100];
```

Here, every item is a score.

You can add more scores:

```ts
scores.push(95);
```

#### Tuple Example

Use a tuple when each position has a specific meaning.

```ts
const userEntry: [number, string, boolean] = [1, "Asha", true];
```

This means:

- `1` is the user id
- `"Asha"` is the user name
- `true` is whether the user is active

Changing the order breaks the meaning.

#### Tuple with Labels

TypeScript supports labels in tuple types to make them easier to understand.

```ts
type UserTuple = [id: number, name: string, isActive: boolean];

const user: UserTuple = [1, "Asha", true];
```

Labels improve readability, but the tuple is still accessed by position.

```ts
console.log(user[0]); // id
console.log(user[1]); // name
```

#### Can we push values to tuples?

Conceptually, a tuple should have a fixed structure.

So in real projects, the simple rule is:

```text
Do not push values into tuples.
```

But TypeScript has one confusing behavior.

Tuples are based on JavaScript arrays at runtime, and arrays have methods like `push`.

So this may be allowed:

```ts
const user: [number, string] = [1, "Asha"];

user.push("admin");

console.log(user); // [1, "Asha", "admin"]
```

This breaks the meaning of the tuple.

Originally the tuple meant:

```text
[id, name]
```

After pushing, it becomes:

```text
[id, name, extraValue]
```

That is why pushing to tuples is not recommended.

To prevent this, use a `readonly` tuple.

```ts
const user: readonly [number, string] = [1, "Asha"];

// user.push("admin"); // Error
```

Better with labels:

```ts
type ReadonlyUserTuple = readonly [id: number, name: string];

const user: ReadonlyUserTuple = [1, "Asha"];
```

Interview answer:

Tuples are meant to have fixed length and fixed position types. Since tuples are arrays at runtime, methods like `push` may be available in some cases, but pushing to tuples is not recommended. Use `readonly` tuples when you want to prevent modification.

#### Tuple with Optional Values

Tuples can have optional positions.

```ts
type SearchResult = [title: string, url: string, description?: string];

const result1: SearchResult = ["TypeScript Docs", "https://www.typescriptlang.org"];
const result2: SearchResult = [
  "TypeScript Docs",
  "https://www.typescriptlang.org",
  "Official TypeScript documentation"
];
```

The third value is optional.

#### Tuple as a Function Return Type

Tuples are useful when a function returns multiple related values.

```ts
function getUserInfo(): [number, string] {
  return [1, "Asha"];
}

const [id, userName] = getUserInfo();
```

This is common when returning compact grouped data.

#### Why can `const [id, name] = getUserInfo()` throw an error?

Sometimes this code can throw an error:

```ts
function getUserInfo(): [number, string] {
  return [1, "Asha"];
}

const [id, name] = getUserInfo();

console.log("values", id, name);
```

Error:

```text
Cannot redeclare block-scoped variable 'name'.
```

This happens because `name` is already a global variable in TypeScript's default DOM/browser types.

In simple words:

```text
You created a top-level variable called name,
but TypeScript already knows a global browser variable called name.
```

Best fix: use a more specific variable name.

```ts
function getUserInfo(): [number, string] {
  return [1, "Asha"];
}

const [id, userName] = getUserInfo();

console.log("values", id, userName);
```

Another fix is to make the file a module by adding this at the bottom:

```ts
export {};
```

Full example:

```ts
function getUserInfo(): [number, string] {
  return [1, "Asha"];
}

const [id, name] = getUserInfo();

console.log("values", id, name);

export {};
```

Why does `export {}` fix it?

Without `export {}`, TypeScript treats the file like a global script. Top-level variables can conflict with global names.

With `export {}`, TypeScript treats the file as a module. Variables stay inside that file's module scope, so `name` does not conflict with the global DOM `name`.

Recommended approach:

```ts
const [id, userName] = getUserInfo();
```

Avoid very generic top-level names like:

- `name`
- `status`
- `event`
- `location`

These names often exist in browser global types.

#### Realtime Use Cases

Tuples are useful for:

- Coordinates: `[x, y]`
- API pairs: `[statusCode, message]`
- React-style state pairs: `[value, setValue]`
- Function return pairs: `[error, data]`
- CSV row parsing: `[id, name, email]`

Examples:

```ts
const point: [number, number] = [10, 20];
const response: [number, string] = [200, "Success"];
```

#### Interview Summary

Use an array when you have many values of the same type.

Use a tuple when the number, order, and type of values matter.

Tuples are common in interviews because they test whether you understand exact positions and exact types.

### How do you prevent mutation?

Use `readonly` arrays.

```ts
const roles: readonly string[] = ["admin", "user"];
```

Readonly arrays prevent methods like `push`, `pop`, and direct index assignment.

### What should you know for coding rounds?

- `map` transforms every item.
- `filter` keeps matching items.
- `reduce` accumulates a result.
- `find` returns the first matching item or `undefined`.
- `some` checks whether at least one item matches.
- `every` checks whether all items match.

## Common Gotchas

- `find` can return `undefined`, so handle that case.
- `reduce` should usually have an initial value.
- `readonly` protects the reference through that type, not the original object everywhere.
- Tuples should be treated as fixed structures. Use `readonly` tuples to prevent accidental `push`.
- Avoid generic top-level names like `name`, `status`, and `event`; they can conflict with DOM globals.
