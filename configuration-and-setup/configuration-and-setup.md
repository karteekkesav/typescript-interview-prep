# Configuration and Setup

## Most Asked Interview Questions

### What is `tsconfig.json`?

`tsconfig.json` tells TypeScript how to compile and type-check the project.

Important options:

- `target`: JavaScript version to output.
- `module`: module system, such as `CommonJS` or `ESNext`.
- `strict`: enables stricter type checking.
- `rootDir`: source root.
- `outDir`: compiled output folder.

### What does `strict` do?

`strict` enables a family of checks that catch unsafe code earlier, including strict null checks and stricter function typing.

### What is the difference between `tsc` and `ts-node`?

- `tsc` compiles TypeScript to JavaScript.
- `ts-node` runs TypeScript files directly for development and practice.

### How do you run these examples?

```bash
npm run example -- arrays/examples.ts
```

### How do you type-check without emitting files?

```bash
npm run check
```

## Common Gotchas

- Node.js does not execute TypeScript directly.
- `noEmit` type-checks only and does not create JavaScript files.
- `skipLibCheck` skips type checking declaration files from dependencies.
