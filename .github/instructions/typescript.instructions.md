---
description: TypeScript conventions for type safety and data validation.
applyTo: "**/*.{ts,tsx}"
---

# TypeScript Instructions

Apply these conventions when writing or changing TypeScript. Several related rules are enforced by tooling instead of being restated here — see "Enforced by tooling" at the end of this file.

## Imports and type declarations

- Prefer `interface` for object shapes that represent a stable contract, especially ones a consumer might extend or that describe props and public APIs.
- Prefer `type` for unions, intersections, tuples, mapped/conditional types, and anything that isn't a plain extensible object shape.

## Modeling async state

- Model asynchronous state as a discriminated union, not independent booleans (for example `isLoading`/`isError` flags that can be inconsistent with each other):

```ts
type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: Error };
```

- Use the discriminant (`status`) in a `switch` to branch on each case, and let the compiler enforce exhaustiveness with a `never`-typed default:

```ts
function render(state: AsyncState<Result>) {
  switch (state.status) {
    case "idle":
      return renderIdle();
    case "loading":
      return renderLoading();
    case "success":
      return renderSuccess(state.data);
    case "error":
      return renderError(state.error);
    default: {
      const _exhaustive: never = state;
      return _exhaustive;
    }
  }
}
```

- Adding a new case should fail to compile everywhere the union is switched on until it's handled; do not add a wildcard `default` that silently swallows new cases.

## Validating data at boundaries

- Validate data at API boundaries (request bodies, query params, external API responses, environment variables) with a runtime schema validator such as Zod, rather than casting with `as`.
- Casting with `as` does not verify anything at runtime; a mismatched shape from an external source will fail later with a confusing error instead of failing where the bad data entered.
- Derive static types from the schema (for example `z.infer<typeof schema>`) so the validated type and the runtime check cannot drift apart.

## Enforced by tooling

These rules are checked automatically by `yarn typecheck` and `yarn lint`; a failure there means the rule was violated, so they are not restated as prose above:

- `strict` mode — `frontend/tsconfig.json` (`compilerOptions.strict`)
- No `any` — ESLint `@typescript-eslint/no-explicit-any` (`frontend/eslint.config.mjs`)
- No `!` non-null assertions — ESLint `@typescript-eslint/no-non-null-assertion`
- `import type` for type-only imports — ESLint `@typescript-eslint/consistent-type-imports` and `verbatimModuleSyntax` in `tsconfig.json`
