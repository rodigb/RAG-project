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
| `frontend-development` | Implementing or testing user-facing features in `frontend/`. |
| `backend-development` | Implementing server-side logic, APIs, or data access in `backend/`. |
| `rag-development` | Building or modifying the RAG pipeline (ingestion, chunking, embeddings, retrieval, generation). |
| `rag-evaluation` | Evaluating a RAG pipeline change's effect on retrieval or answer quality. |
| `code-review` | Reviewing a diff for correctness, regressions, or security-relevant risks. |
| `feature-delivery` | Delivering a requested feature end to end. |
| `skill-review` | Reviewing skill files themselves for clarity and accuracy. |
