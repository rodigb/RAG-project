---
description: File/folder naming, export style, and module organization for the frontend.
applyTo: "frontend/**/*.{ts,tsx}"
---

# Project Structure Instructions

## File and folder naming

- Component files use `PascalCase.tsx`, matching the component name (for example `ChatMessage.tsx` exports `ChatMessage`).
- Hook files use `camelCase.ts` prefixed with `use` (for example `useChatStream.ts`).
- Other modules (utilities, types, constants) use `camelCase.ts`.
- Colocate a component's test next to the file it tests: `ChatMessage.tsx` and `ChatMessage.test.tsx` in the same folder.
- Colocate a hook with the feature that owns it when it's feature-specific; move it to a shared `hooks/` directory only once it's reused by more than one feature.

## Exports

- Use a default export per component file: `export default function ChatMessage(...) { ... }`. SVG icon components in `src/assets/icons/` use named exports.
- Use named exports for anything that isn't the file's single component (types, constants, helper functions colocated in the same file).

## Barrel files

- Do not add barrel `index.ts` re-export files. Import directly from the module that defines the symbol (for example `import ChatMessage from "@/components/ChatMessage"`, not from a folder's `index.ts`).

## Path aliases

- Use the `@/*` path alias mapped to `src/*` for intra-app imports (for example `@/components/ChatMessage`, `@/lib/theme`) instead of long relative paths like `../../../lib/theme`.
- Keep the alias declared consistently in both `tsconfig.json` (`compilerOptions.paths`) and the Vite config (`resolve.alias`) so editor navigation and the build agree.
- Use relative imports (`./`, `../`) only for files within the same feature folder; use the `@/*` alias when crossing feature boundaries.

## Enforced by tooling

- No barrel files — ESLint `filenames/no-index` (`frontend/eslint.config.mjs`) rejects any file named `index.ts`/`index.tsx` before it can be created. Run `yarn lint` to check.
