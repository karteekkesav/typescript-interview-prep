# Basic Types

## Most Asked Interview Questions

### What are the basic types in TypeScript?

Common basic types include:

- `string`
- `number`
- `boolean`
- `null`
- `undefined`
- `symbol`
- `bigint`
- arrays
- tuples
- objects

### What is the difference between `any` and `unknown`?

`any` disables type checking. `unknown` forces you to narrow the value before using it.

Prefer `unknown` when a value can be anything.

### What is the difference between `never`, `unknown`, and `any`?

These three types are common in interviews because they test how well you understand TypeScript's type safety.

| Type | Meaning | Safety Level | Common Use |
| --- | --- | --- | --- |
| `any` | Can be anything, and TypeScript will not check it | Unsafe | Legacy code, quick migration, temporary escape hatch |
| `unknown` | Can be anything, but must be checked before use | Safe | External data, API responses, JSON parsing, catch blocks |
| `never` | A value that should never exist | Very strict | Exhaustive checks, functions that always throw, impossible states |

#### `any`

`any` tells TypeScript: "Do not check this value."

```ts
let value: any = "hello";

value.toUpperCase();
value.toFixed();
value.someProperty.deep.call();
```

TypeScript allows all of these, even though some may fail at runtime.

Use `any` only when:

- You are migrating old JavaScript code.
- A third-party library has missing or incorrect types.
- You need a temporary escape hatch and plan to replace it later.

Interview answer:

`any` removes type safety. It should be avoided unless there is a strong reason.

#### `unknown`

`unknown` means: "This value can be anything, so check it before using it."

```ts
let value: unknown = "hello";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```

You cannot directly call methods on `unknown`. You must narrow it first.

Use `unknown` for:

- Values from `JSON.parse`
- API responses before validation
- User input
- Error values in `catch`
- Values from external systems

Interview answer:

`unknown` is the safer version of `any` because it forces type checking before usage.

#### `never`

`never` means: "This should not be possible."

It appears in two common situations.

First, a function that never returns:

```ts
function throwError(message: string): never {
  throw new Error(message);
}
```

Second, exhaustive checking:

```ts
type Status = "success" | "error";

function handleStatus(status: Status): string {
  switch (status) {
    case "success":
      return "Done";
    case "error":
      return "Failed";
    default: {
      const exhaustiveCheck: never = status;
      return exhaustiveCheck;
    }
  }
}
```

If a new status is added later and not handled, TypeScript will show an error.

Interview answer:

`never` represents impossible values and is useful for exhaustive checks in union types.

#### Simple Comparison

```ts
const unsafeValue: any = "hello";
unsafeValue.toFixed(); // TypeScript allows this, but runtime can fail.

const safeValue: unknown = "hello";
// safeValue.toFixed(); // TypeScript blocks this.

if (typeof safeValue === "string") {
  safeValue.toUpperCase(); // Safe after narrowing.
}

function crash(): never {
  throw new Error("This function never returns.");
}
```

#### Interview Summary

- Use `any` when you want to opt out of TypeScript checking.
- Use `unknown` when a value is uncertain but you still want type safety.
- Use `never` for impossible cases, exhaustive checks, and functions that do not return.

### What happens if function return types are `any` and `unknown`?

The return type affects the caller.

If a function returns `any`, TypeScript allows the caller to do anything with the returned value.

If a function returns `unknown`, TypeScript forces the caller to check the value before using it.

#### Function Returning `any`

```ts
function getValueAsAny(): any {
  return "hello";
}

const result = getValueAsAny();

result.toUpperCase(); // Allowed
result.toFixed(); // Also allowed by TypeScript, but runtime error
```

This is dangerous because TypeScript stops protecting you.

The value is actually a string, but TypeScript still allows number methods like `toFixed`.

Interview answer:

`any` return type pushes unsafe code to the caller because TypeScript allows everything on the returned value.

#### Function Returning `unknown`

```ts
function getValueAsUnknown(): unknown {
  return "hello";
}

const result = getValueAsUnknown();

// result.toUpperCase(); // Error

if (typeof result === "string") {
  console.log(result.toUpperCase()); // Safe
}
```

This is safer because TypeScript says:

```text
First prove what this value is, then use it.
```

Interview answer:

`unknown` return type protects the caller because the value must be narrowed before use.

#### API Response Use Case

Avoid this when possible:

```ts
function parseJsonAsAny(json: string): any {
  return JSON.parse(json);
}

const user = parseJsonAsAny('{"name":"Asha","age":25}');

console.log(user.name); // Allowed
console.log(user.salary.amount); // Also allowed by TypeScript, but may crash
```

Prefer this:

```ts
function parseJsonAsUnknown(json: string): unknown {
  return JSON.parse(json);
}

const user = parseJsonAsUnknown('{"name":"Asha","age":25}');

// console.log(user.name); // Error

if (
  typeof user === "object" &&
  user !== null &&
  "name" in user
) {
  console.log(user.name); // Allowed after checking
}
```

#### Simple Comparison

| Return Type | Caller Can Use Directly? | Type Safety | Best Use Case |
| --- | --- | --- | --- |
| `any` | Yes | Unsafe | Temporary escape hatch, legacy code |
| `unknown` | No, must check first | Safe | JSON parsing, APIs, user input, external data |

#### Interview Summary

- `any` return type says: "Trust me, do not check this."
- `unknown` return type says: "This could be anything, check before using."
- Prefer `unknown` when returning data from uncertain sources.
- Avoid `any` unless you really need to bypass TypeScript temporarily.

### What is `never`?

`never` represents a value that should never occur, such as a function that always throws or an impossible branch.

### What is `void`?

`void` means a function does not return a meaningful value.

### What is the difference between `never` and `void`?

This is a very common interview question.

Simple memory trick:

```text
void  = returns back empty-handed
never = never returns back
```

#### `void`

`void` means the function completes normally, but it does not return any useful value.

Use `void` for functions that perform an action:

- Logging a message
- Sending a notification
- Updating the screen
- Saving something without returning data

Example:

```ts
function sendSms(phone: string, message: string): void {
  console.log(`Sending "${message}" to ${phone}`);
}

sendSms("9999999999", "Your OTP is 1234");

console.log("This line runs after sendSms");
```

The function runs, finishes, and control comes back to the next line.

So this is valid:

```ts
function doSomething(): void {
  return;
}
```

#### `never`

`never` means the function never successfully completes.

Use `never` for functions that:

- Throw an error
- Stop the program
- Run forever
- Represent impossible code paths

Example:

```ts
function blockUser(reason: string): never {
  throw new Error(reason);
}

blockUser("Invalid password");

console.log("This line will not run");
```

The function throws an error, so control does not come back normally.

So this is valid:

```ts
function fail(): never {
  throw new Error("Failed");
}
```

But this is not valid:

```ts
function wrong(): never {
  return;
}
```

Because `never` means the function must not return normally.

#### Form Validation Use Case

```ts
function showValidationMessage(message: string): void {
  console.log(`Validation message: ${message}`);
}

function stopFormSubmit(message: string): never {
  throw new Error(message);
}
```

`showValidationMessage` is `void` because it shows the message and finishes.

`stopFormSubmit` is `never` because it stops the flow completely by throwing an error.

#### Side-by-Side Example

```ts
function warnUser(): void {
  console.log("Password is weak");
}

function rejectUser(): never {
  throw new Error("Password is invalid");
}

warnUser();
console.log("After warnUser"); // runs

rejectUser();
console.log("After rejectUser"); // does not run
```

#### Interview Summary

| Type | Meaning | Function completes? | Example |
| --- | --- | --- | --- |
| `void` | Returns nothing useful | Yes | Logging, showing message, sending SMS |
| `never` | Never returns normally | No | Throwing error, infinite loop, impossible state |

## Common Gotchas

- `number` covers integers and decimals.
- `null` and `undefined` are different values.
- Avoid `any` unless you have a specific reason.
