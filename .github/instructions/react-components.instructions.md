---
description: Conventions for writing React components in this project.
applyTo: "**/*.{tsx,jsx}"
---

# React Component Instructions

Apply these conventions when creating or changing React components.

## Component structure

- Write functional components with hooks. Never write class components.
- Avoid wrapping a component in `React.memo` unless there is a clear, demonstrated performance rationale; it adds comparison overhead and complexity that is not worth paying for by default.
- Give `React.createContext` a meaningful default value that reflects real usage, rather than `null` or `undefined`, so consumers used outside a provider fail predictably or behave sensibly.
- Before writing styled markup, check `src/components/ui/` for an existing primitive. Never copy a primitive's class string into a page.
- Declare props with an `interface <Name>Props` above the component, and destructure them with defaults (`tone = "outline"`). Don't use `React.FC` except for SVG icon components in `src/assets/icons/`.

## Refs and the DOM

- In function components, use `useRef` instead of `createRef`.
- Prefer refs to access DOM elements instead of querying them by ID, class name, or other selectors. Querying the DOM directly bypasses React's rendering model and can read stale or incorrect elements.

## Performance

- Use `useCallback` for functions passed to child components or used as effect dependencies when reference stability matters for avoiding unnecessary re-renders or re-running effects.
- Memoize anything deemed expensive (for example, costly computations or derived data over large collections) with `useMemo`; do not memoize trivial values.

## Organizing logic

- Extract business logic out of the component whenever it has more than five hooks or twenty lines of non-JSX logic, or when the logic is reused across different files. Move it into a custom hook or plain function.
- Try not to define functions or variables within JSX. Declare them above the `return` statement so the JSX stays focused on structure.

## Enforced by tooling

- Always use braces for `if` statements, even for single-statement bodies — ESLint `curly` (`frontend/eslint.config.mjs`). Run `yarn lint` to check.
