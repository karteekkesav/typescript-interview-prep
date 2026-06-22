# Introduction to TypeScript

## Preparation Order

Follow this order for interview preparation:

1. `introduction-to-typescript`
2. `configuration-and-setup`
3. `basic-types`
4. `type-inference`
5. `strings`
6. `arrays`
7. `objects`
8. `functions`
9. `interfaces`
10. `type-aliases-and-differences-from-interfaces`
11. `types-interfaces`
12. `unions-and-intersections`
13. `literal-types`
14. `type-assertions-and-type-guards`
15. `classes-in-typescript`
16. `generics`
17. `utility-types`
18. `enums`
19. `promises-async-await`

## Most Asked Interview Questions

### What is TypeScript?

TypeScript is a typed superset of JavaScript. It adds static type checking and compiles to plain JavaScript.

### Why use TypeScript?

Interview answer:

- It catches many bugs before runtime.
- It improves editor autocomplete and refactoring.
- It documents data shapes directly in code.
- It scales better for large applications.

### Does TypeScript run directly in Node.js?

Node.js runs JavaScript. TypeScript must be compiled with `tsc` or executed through a tool like `ts-node`.

### Is TypeScript strongly typed?

TypeScript is statically typed, but its type system is structural and gradually typed. You can opt out with `any`, though that should be avoided when possible.

## Common Gotchas

- TypeScript types do not exist at runtime.
- TypeScript does not fix runtime logic errors by itself.
- A successful compile does not guarantee correct business behavior.
