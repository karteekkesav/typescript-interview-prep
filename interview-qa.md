# TypeScript Interview Q&A

## Q1. Why TypeScript over JavaScript?

JavaScript is dynamically typed. Type errors are usually found at runtime.

TypeScript adds static typing, so many mistakes are caught before running the code.

Example JavaScript problem:

```ts
function add(a, b) {
  return a + b;
}

add(10, "20"); // "1020"
```

TypeScript version:

```ts
function add(a: number, b: number): number {
  return a + b;
}

// add(10, "20"); // Error
```

Interview answer:

TypeScript improves JavaScript by adding type safety, better autocomplete, safer refactoring, and clearer contracts for functions, objects, APIs, and components.

## Q2. Difference between Interface and Type?

Both `interface` and `type` can describe object shapes.

```ts
interface User {
  id: number;
  name: string;
}

type Product = {
  id: number;
  title: string;
};
```

Main differences:

| Feature | Interface | Type |
| --- | --- | --- |
| Object shape | Yes | Yes |
| Union types | No | Yes |
| Tuple types | No | Yes |
| Declaration merging | Yes | No |
| Extending | `extends` | intersection `&` |

Interface extension:

```ts
interface Admin extends User {
  role: "admin";
}
```

Type union:

```ts
type Status = "loading" | "success" | "error";
```

Interview answer:

Use `interface` for object models that may be extended. Use `type` for unions, intersections, tuples, utility types, and flexible type composition.

### React Context: Interface vs Type

In React, both `interface` and `type` are commonly used for props.

#### Using `interface` for React Props

```tsx
interface UserCardProps {
  id: number;
  name: string;
  email?: string;
  onSelect: (id: number) => void;
}

function UserCard({ id, name, email, onSelect }: UserCardProps) {
  return (
    <div>
      <h3>{name}</h3>
      {email && <p>{email}</p>}
      <button onClick={() => onSelect(id)}>Select</button>
    </div>
  );
}
```

This works well because props are object shapes.

Use `interface` when:

- Props are simple object shapes.
- You expect the props type to be extended.
- You are building shared component APIs.

#### Extending Props with `interface`

```tsx
interface BaseButtonProps {
  label: string;
  disabled?: boolean;
}

interface PrimaryButtonProps extends BaseButtonProps {
  loading?: boolean;
}

function PrimaryButton({ label, disabled, loading }: PrimaryButtonProps) {
  return (
    <button disabled={disabled || loading}>
      {loading ? "Loading..." : label}
    </button>
  );
}
```

Here, `PrimaryButtonProps` reuses everything from `BaseButtonProps` and adds `loading`.

This is one place where `interface` feels very natural.

#### Using `type` for React Props

```tsx
type AlertProps = {
  message: string;
  type: "success" | "error" | "warning";
  onClose?: () => void;
};

function Alert({ message, type, onClose }: AlertProps) {
  return (
    <div className={`alert alert-${type}`}>
      <p>{message}</p>
      {onClose && <button onClick={onClose}>Close</button>}
    </div>
  );
}
```

This also works perfectly.

Use `type` when:

- You need union types.
- You need literal values like `"success" | "error"`.
- You need intersections.
- You are creating component variants.
- You are using utility types like `Pick`, `Omit`, or `Partial`.

#### `type` is Better for Component Variants

For components with different prop rules, `type` is usually better.

```tsx
type ButtonProps =
  | {
      variant: "link";
      href: string;
      onClick?: never;
      children: React.ReactNode;
    }
  | {
      variant: "button";
      onClick: () => void;
      href?: never;
      children: React.ReactNode;
    };

function Button(props: ButtonProps) {
  if (props.variant === "link") {
    return <a href={props.href}>{props.children}</a>;
  }

  return <button onClick={props.onClick}>{props.children}</button>;
}
```

Now TypeScript protects invalid usage:

```tsx
<Button variant="link" href="/home">Home</Button>

<Button variant="button" onClick={() => console.log("clicked")}>
  Save
</Button>

// Error: link needs href
// <Button variant="link">Home</Button>

// Error: button should not receive href
// <Button variant="button" href="/home" onClick={() => {}}>
//   Save
// </Button>
```

This is harder to express cleanly with only `interface`.

#### Typing `children`

Use `React.ReactNode` when a component accepts children.

```tsx
type CardProps = {
  title: string;
  children: React.ReactNode;
};

function Card({ title, children }: CardProps) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

Usage:

```tsx
<Card title="Profile">
  <p>User details go here.</p>
</Card>
```

#### Extending Native HTML Props

In React projects, you often want your component to accept normal HTML attributes.

Example using `interface`:

```tsx
interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

function TextInput({ label, id, ...inputProps }: TextInputProps) {
  return (
    <label htmlFor={id}>
      {label}
      <input id={id} {...inputProps} />
    </label>
  );
}
```

Now `TextInput` accepts normal input props like:

```tsx
<TextInput
  id="email"
  label="Email"
  type="email"
  placeholder="Enter email"
  onChange={(event) => console.log(event.target.value)}
/>
```

Example using `type`:

```tsx
type TextInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};
```

Both are valid.

#### Using Utility Types with React Props

`type` is often convenient with utility types.

```tsx
type User = {
  id: number;
  name: string;
  email: string;
  password: string;
};

type UserProfileProps = {
  user: Omit<User, "password">;
};

function UserProfile({ user }: UserProfileProps) {
  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
}
```

Here, `Omit<User, "password">` prevents the password from being passed into the UI component.

#### React Interview Summary

For React props:

- Use `interface` for simple extendable object props.
- Use `type` for unions, variants, utility types, and complex prop rules.
- Both are accepted in real React projects.
- Team convention matters. Some teams prefer `type` for all props; others prefer `interface` for component props.

Short answer:

```text
Interface is great for object props and extension.
Type is more flexible for unions, variants, and utility type composition.
```

## Q3. Difference between Any and Unknown?

`any` disables type checking.

```ts
let value: any = "hello";

value.toUpperCase(); // Allowed
value.toFixed(); // Also allowed, but runtime error
```

`unknown` forces you to check the type before using it.

```ts
let value: unknown = "hello";

// value.toUpperCase(); // Error

if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```

Interview answer:

`any` is unsafe because TypeScript allows everything. `unknown` is safer because it requires narrowing before use.

## Q4. What are Generics?

Generics allow reusable code while preserving type information.

```ts
function identity<T>(value: T): T {
  return value;
}

const name = identity("Asha"); // string
const age = identity(25); // number
```

Without generics, you may use `any`, which loses type safety.

```ts
function identityUnsafe(value: any): any {
  return value;
}
```

Generic API response example:

```ts
type ApiResponse<T> = {
  data: T;
  statusCode: number;
};

type User = {
  id: number;
  name: string;
};

const response: ApiResponse<User> = {
  data: { id: 1, name: "Asha" },
  statusCode: 200
};
```

Interview answer:

Generics help create reusable types, functions, and components without losing the exact type of the value being passed.

## Q5. What is Partial?

`Partial<T>` makes all properties of a type optional.

```ts
type User = {
  id: number;
  name: string;
  email: string;
};

type UserUpdate = Partial<User>;
```

Now `UserUpdate` means:

```ts
{
  id?: number;
  name?: string;
  email?: string;
}
```

Useful for update forms:

```ts
const updateUser: Partial<User> = {
  name: "Asha Sharma"
};
```

Interview answer:

`Partial` is commonly used when updating only some fields of an object.

## Q6. What is Omit?

`Omit<T, K>` creates a type by removing selected keys from another type.

```ts
type User = {
  id: number;
  name: string;
  password: string;
};

type PublicUser = Omit<User, "password">;
```

Now `PublicUser` means:

```ts
{
  id: number;
  name: string;
}
```

Interview answer:

Use `Omit` when you want most properties from a type except a few sensitive or unnecessary fields.

## Q7. What is Pick?

`Pick<T, K>` creates a type by selecting specific keys from another type.

```ts
type User = {
  id: number;
  name: string;
  email: string;
  password: string;
};

type UserCard = Pick<User, "id" | "name">;
```

Now `UserCard` means:

```ts
{
  id: number;
  name: string;
}
```

Interview answer:

Use `Pick` when you need only selected properties from a larger type.

## Q8. What is Record?

`Record<K, V>` creates an object type where keys are `K` and values are `V`.

```ts
type Role = "admin" | "user" | "guest";

const permissions: Record<Role, string[]> = {
  admin: ["read", "write", "delete"],
  user: ["read", "write"],
  guest: ["read"]
};
```

Another example:

```ts
const scores: Record<string, number> = {
  asha: 95,
  ravi: 88
};
```

Interview answer:

Use `Record` when you want to type an object map or dictionary.

## Q9. How do you type React Props?

Use `type` or `interface` to define the props object.

```tsx
type ButtonProps = {
  label: string;
  disabled?: boolean;
  onClick: () => void;
};

function Button(props: ButtonProps) {
  return (
    <button disabled={props.disabled} onClick={props.onClick}>
      {props.label}
    </button>
  );
}
```

With destructuring:

```tsx
function Button({ label, disabled = false, onClick }: ButtonProps) {
  return (
    <button disabled={disabled} onClick={onClick}>
      {label}
    </button>
  );
}
```

Interview answer:

React props are typed by defining the expected shape of the props object, including required props, optional props, and callback functions.

## Q10. How do you type useState?

TypeScript often infers `useState` automatically.

```tsx
const [count, setCount] = useState(0);
```

Here, `count` is inferred as `number`.

Use explicit types when the initial value is unclear.

```tsx
type User = {
  id: number;
  name: string;
};

const [user, setUser] = useState<User | null>(null);
```

For arrays:

```tsx
const [users, setUsers] = useState<User[]>([]);
```

Interview answer:

Use inference for simple initial values. Add explicit generic types for `null`, empty arrays, API data, and complex state.

## Q11. How do you type API responses?

Define a type for the response shape.

```ts
type User = {
  id: number;
  name: string;
  email: string;
};

type ApiResponse<T> = {
  data: T;
  statusCode: number;
  message: string;
};

async function fetchUser(): Promise<ApiResponse<User>> {
  const response = await fetch("/api/user");
  return response.json();
}
```

For list responses:

```ts
async function fetchUsers(): Promise<ApiResponse<User[]>> {
  const response = await fetch("/api/users");
  return response.json();
}
```

Interview answer:

Use interfaces or type aliases for API objects, and use generics like `ApiResponse<T>` when many API responses share the same structure.

## Q12. What are Union Types?

A union type means a value can be one of multiple types or values.

```ts
type Id = string | number;

let userId: Id = 101;
userId = "user-101";
```

Function example:

```ts
function formatId(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }

  return id.toFixed(0);
}
```

Interview answer:

Union types use `|` and are useful when a value can have multiple valid forms, such as IDs, statuses, API results, and component variants.

## Q13. What are Literal Types?

Literal types restrict values to exact values.

```ts
type Status = "loading" | "success" | "error";

let status: Status = "loading";
status = "success";
// status = "done"; // Error
```

Useful for fixed choices:

```ts
type ButtonVariant = "primary" | "secondary" | "danger";
```

Interview answer:

Literal types are used when a value must be one of a fixed set of exact values.

## Q14. What is Type Assertion?

Type assertion tells TypeScript to treat a value as a specific type.

```ts
const input = document.getElementById("username") as HTMLInputElement;

console.log(input.value);
```

Another example:

```ts
const value: unknown = "hello";
const text = value as string;

console.log(text.toUpperCase());
```

Important:

Type assertion does not change runtime data. It only changes what TypeScript believes.

Interview answer:

Type assertion is used when you know more about a value's type than TypeScript can infer, but it should be used carefully because incorrect assertions can hide bugs.

## Q15. What are Enums?

Enums define named constants.

```ts
enum OrderStatus {
  Pending = "PENDING",
  Paid = "PAID",
  Shipped = "SHIPPED",
  Cancelled = "CANCELLED"
}

function printStatus(status: OrderStatus): void {
  console.log(status);
}

printStatus(OrderStatus.Paid);
```

String literal union alternative:

```ts
type OrderStatusType = "PENDING" | "PAID" | "SHIPPED" | "CANCELLED";
```

Interview answer:

Enums are useful for named constants, but string literal unions are often preferred in modern TypeScript because they are simpler and do not create extra runtime code.

## Extra: Event Types in React

For input change events:

```tsx
function SearchBox() {
  const [search, setSearch] = useState("");

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  return <input value={search} onChange={handleChange} />;
}
```

For button click events:

```tsx
function SaveButton() {
  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    console.log("Clicked", event.currentTarget.disabled);
  }

  return <button onClick={handleClick}>Save</button>;
}
```

Interview answer:

Use `React.ChangeEvent<HTMLInputElement>` for input changes and `React.MouseEvent<HTMLButtonElement>` for button clicks. The HTML element type changes depending on the element.
