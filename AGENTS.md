# AGENTS.md

Instructions for AI coding agents working in this repository. Keep this file short and factual; update it when the stack, commands, or folder layout change.

## Stack and versions

| Area | Choice |
| --- | --- |
| Frontend framework | React 19 + TypeScript 6 (`~6.0`; typescript-eslint does not support 6.1+/7 yet) |
| Frontend build tool | Vite 8, with Vite DevTools in dev (`devtools.apply: 'serve'`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`; tokens in `frontend/src/index.css`, component tone classes in `frontend/src/lib/theme.ts`) |
| Frontend lint/format | ESLint 9 (not 10: `eslint-plugin-jsx-a11y` supports up to 9) + typescript-eslint; Prettier + `prettier-plugin-tailwindcss` |
| Frontend test runner | Vitest + React Testing Library + MSW |
| Package manager | Yarn 1 (classic); commit `yarn.lock`, never mix with npm |
| Node.js | 24 LTS (see `.nvmrc`); minimum `^22.22.2 \|\| >=24.15.0` (Vitest, jsdom, MSW and jest-dom need Node 22+) |
| Backend | Python (FastAPI) |
| Evaluations | TypeScript |

`frontend/` is scaffolded. `backend/` and `evaluations/` are not yet scaffolded; use the choices above when scaffolding them, and register the commands below as scripts/tasks once each project exists.

Frontend decisions (see `docs/decisions/0001-frontend-libraries.md`; do not swap without asking):

- Routing: **React Router** (data/library mode, `createBrowserRouter`). Pages live in `frontend/src/pages/`.
- Server data (documents, settings, health): **TanStack Query**. Streaming chat answers use a dedicated custom hook over `fetch` + `AbortController`, not TanStack Query.
- Answer rendering: **react-markdown** with **rehype-sanitize**. Never render model output as raw HTML.
- First version scope: the **landing page** only. Chat, documents, and settings pages come later; do not build them unless asked.

React Router is installed. Add the other libraries when the first feature needs them.

### Lint/type-check tooling

These configs enforce several repository conventions:

- `frontend/tsconfig.app.json` — strict TypeScript for `src/` and the `@/*` path alias (`tsconfig.node.json` covers `vite.config.ts`).
- `frontend/eslint.config.js` — type-aware typescript-eslint; no `any`, no `!`, `import type`, `curly`, no barrel files (`check-file/filename-blocklist`), `jsx-a11y` recommended rules, React hooks rules.
- `frontend/.prettierrc.json` — `prettier-plugin-tailwindcss` for class ordering.
- `backend/pyproject.toml` — planned: `ruff` and `mypy --strict` configuration (not created yet).

These configs are the source of truth for the rules they cover; the matching `.github/instructions/*.instructions.md` files note this under "Enforced by tooling" instead of restating the rule as prose.

## Commands

Run commands from inside the relevant folder (`frontend/`, `backend/`, `evaluations/`) unless noted otherwise.

**Frontend** (from `frontend/`; run `yarn install` first):
- Dev server: `yarn dev` (Vite DevTools dock appears on the page)
- Build: `yarn build` (type-checks, then builds)
- Lint: `yarn lint` (auto-fix: `yarn lint:fix`)
- Type-check: `yarn typecheck`
- Format: `yarn format` (check only: `yarn format:check`)
- Test: `yarn test` (watch mode: `yarn test:watch`)
- Everything before a commit: `yarn run check` (Yarn Classic reserves `yarn check` for its built-in command)

**Backend** (Python/FastAPI, once scaffolded):
- Dev server: `uvicorn <module>:app --reload`
- Lint: `ruff check .`
- Type-check: `mypy .`
- Test: `pytest`

**Evaluations** (TypeScript, once scaffolded):
- Run evaluation suite: see `evaluations/` once scripts are added.

Agents should run the narrowest relevant command to verify their own changes rather than guessing whether something passes.

**Shell:** the developer uses Git Bash on Windows. Give terminal commands in bash syntax (`rm`, `cp`, forward slashes), not PowerShell or cmd.

**CI:** `.github/workflows/ci.yml` runs on every push to `main` and every pull request: `yarn install --frozen-lockfile`, then lint, type-check, format check, tests, and build in `frontend/`, on the Node version in `.nvmrc`. A change is not done until `yarn run check` and `yarn build` pass locally. If you add a dependency, commit the updated `yarn.lock` with `package.json`, or CI's frozen install fails.

## Folder layout

- `frontend/` — React + TypeScript UI (Vite, Tailwind v4).
- `backend/` — Python/FastAPI server: API routes, RAG orchestration, persistence.
- `infrastructure/` — deployment, environment, and infra-as-code configuration.
- `evaluations/` — RAG evaluation datasets, scripts, and reports (TypeScript).
- `docs/` — architecture notes (`docs/architecture.md`), the AI engineering workflow (`docs/ai-engineering-workflow.md`), and `docs/decisions/` for decision records.
- `.claude/skills/` — on-demand skills (see index below).
- `.github/instructions/` — always-relevant conventions referenced by skills (see index below).

## Instruction index

Located in `.github/instructions/`. Apply these automatically when touching matching files.

| File | Applies to | When it applies |
| --- | --- | --- |
| `accessibility.instructions.md` | `**/*.{html,css,ts,tsx}` | Any user-facing interface or interaction; targets WCAG 2.2 AA. |
| `react-components.instructions.md` | `**/*.{tsx,jsx}` | Writing or changing React components. |
| `typescript.instructions.md` | `**/*.{ts,tsx}` | Writing or changing TypeScript; type safety and boundary validation. |
| `tailwind-styling.instructions.md` | `**/*.{tsx,css}` | Styling with Tailwind CSS v4; class naming, tokens, variants. |
| `project-structure.instructions.md` | `frontend/**/*.{ts,tsx}` | Naming files/folders, exports, barrel files, and path aliases. |
| `testing.instructions.md` | `**/*.test.{ts,tsx}` | Writing frontend tests (Vitest, Testing Library, MSW). |
| `data-fetching.instructions.md` | `frontend/**/*.{ts,tsx}` | Fetching data from the backend API. |
| `chat-ui.instructions.md` | `frontend/**/*.{ts,tsx}` | Building the RAG chat/answer interface: streaming, citations, untrusted output. |

## Skill index

Located in `.claude/skills/`. Invoke the matching skill for its task type.

| Skill | Use when |
| --- | --- |
| `frontend-development` | Implementing, styling, or testing UI in `frontend/`. |
| `backend-development` | Implementing routes, services, or persistence in `backend/`. |
| `rag-development` | Changing ingestion, chunking, embeddings, retrieval, or generation logic, typically in `backend/`. |
| `rag-evaluation` | Running or reporting evaluations with the datasets and scripts in `evaluations/`. |
| `code-review` | Reviewing a diff anywhere in the repository, including `frontend/`, `backend/`, and `evaluations/`. |
| `feature-delivery` | Delivering a feature that spans multiple areas, such as `frontend/` and `backend/` together. |
| `skill-review` | Reviewing skill files in `.claude/skills/`. |
