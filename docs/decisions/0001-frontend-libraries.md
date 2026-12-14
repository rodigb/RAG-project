# 0001: Frontend routing, data fetching, and markdown rendering

- **Status:** Accepted
- **Date:** 2026-12-12

## Context

The frontend (React 19, Vite 8, TypeScript, Tailwind v4) needs client-side routing,
a way to load server data from the backend API, and a safe way to render model
answers, which arrive as markdown and must be treated as untrusted
(see `.github/instructions/chat-ui.instructions.md`).

## Decision

| Need | Choice | Why |
| --- | --- | --- |
| Routing | React Router | Most widely used React router; well documented; easy to explain. |
| Server data | TanStack Query | Built-in caching, loading/error states, retries, cancellation; fits the "explicit loading, error, empty states" rule. |
| Streaming chat | Custom hook over `fetch` + `AbortController` | Token streams are not request/response data; TanStack Query is not a good fit. Needed for the stop/retry behaviour in the chat UI rules. |
| Markdown answers | react-markdown + rehype-sanitize | Renders markdown without `dangerouslySetInnerHTML`; sanitises model output. |

Current scope: a blank home screen with one placeholder button. Further features follow later.

## Alternatives considered

- **TanStack Router:** fully type-safe routes, but newer and less common. Can be revisited if route typing becomes a pain point.
- **Plain fetch hooks:** no dependency, but caching, retries and request de-duplication would be re-implemented by hand.
- **Plain-text answers:** simplest, but loses lists, code blocks and links that RAG answers commonly contain.

## Consequences

- `data-fetching.instructions.md` should name TanStack Query and its conventions (query key structure, one `QueryClient` in `src/lib/queryClient.ts`).
- Tests mock HTTP with MSW, never TanStack Query itself.
- Libraries are installed when the first feature that needs them is built.
