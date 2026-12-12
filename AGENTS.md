# AGENTS.md

Instructions for AI coding agents working in this repository. Keep this file short and factual; update it when the stack, commands, or folder layout change.

## Stack and versions

| Area | Choice |
| --- | --- |
| Frontend framework | React + TypeScript |
| Frontend build tool | Vite |
| Styling | Tailwind CSS v4 |
| Frontend test runner | Vitest |
| Package manager | Yarn |
| Backend | Python (FastAPI) |
| Evaluations | TypeScript |

`frontend/`, `backend/`, and `evaluations/` are not yet scaffolded. Use the choices above when scaffolding them, and register the commands below as the corresponding scripts/tasks once each project exists.

### Lint/type-check tooling already in place

Even before the apps are scaffolded, the configs that enforce several repository conventions already exist, so `yarn lint`/`yarn typecheck` (frontend) and `ruff check .`/`mypy .` (backend) will work as soon as the matching devDependencies are installed:

- `frontend/tsconfig.json` — strict TypeScript.
- `frontend/eslint.config.mjs` — no `any`, no `!`, `import type`, `curly`, no barrel files, `jsx-a11y` recommended rules. See its header comment for the required `yarn add -D ...` packages.
- `frontend/.prettierrc.json` — `prettier-plugin-tailwindcss` for class ordering.
- `backend/pyproject.toml` — `ruff` and `mypy --strict` configuration.

These configs are the source of truth for the rules they cover; the matching `.github/instructions/*.instructions.md` files note this under "Enforced by tooling" instead of restating the rule as prose.

## Commands

Run commands from inside the relevant folder (`frontend/`, `backend/`, `evaluations/`) unless noted otherwise.

**Frontend** (once scaffolded, via Yarn scripts):
- Dev server: `yarn dev`
- Build: `yarn build`
- Lint: `yarn lint`
- Type-check: `yarn typecheck`
- Test: `yarn test`

**Backend** (Python/FastAPI, once scaffolded):
- Dev server: `uvicorn <module>:app --reload`
- Lint: `ruff check .`
- Type-check: `mypy .`
- Test: `pytest`

**Evaluations** (TypeScript, once scaffolded):
- Run evaluation suite: see `evaluations/` once scripts are added.

Agents should run the narrowest relevant command to verify their own changes rather than guessing whether something passes.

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
