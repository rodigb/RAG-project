---
description: Conventions for the RAG chat/answer interface, including streaming, citations, and untrusted model output.
applyTo: "frontend/**/*.{ts,tsx}"
---

# Chat UI Instructions

Apply these conventions to the chat/answer experience: message rendering, streaming, citations, and related controls.

## Streaming answers

- Render streamed answers (SSE or a `fetch` streaming body) incrementally as chunks arrive; do not wait for the full response before showing anything.
- Provide a **stop** control that aborts the in-flight stream (via `AbortController`) and leaves the partial answer visible rather than discarding it.
- Provide a **retry** control for a failed or stopped answer that reissues the request, replacing the incomplete answer rather than appending a duplicate.
- Guard against state updates from a stream that the user has already stopped, retried, or navigated away from (check an abort flag or the controller's `signal.aborted` before applying a chunk).

## Model output is untrusted

- Never render model output with `dangerouslySetInnerHTML`.
- Render markdown through a sanitizing renderer (for example `react-markdown` with `rehype-sanitize`, or the project's established equivalent). Treat model-generated markdown/HTML exactly like untrusted user input, even though it comes from "your own" model call.
- Do not execute, `eval`, or otherwise interpret model output as code in the browser.

## Citations

- Render citations as explicit, linked markers (for example numbered footnotes or inline source chips) tied to the specific retrieved passage they support.
- Preserve the source identifiers and location metadata produced by the retrieval pipeline (see the `rag-development` skill) through to the rendered citation — a citation must be traceable back to an actual retrieved chunk.
- Do not render a citation for a claim that cannot be traced to retrieved content; if the pipeline provides no supporting source, show that the answer is unsupported rather than fabricating a reference.

## Screen reader announcements

- Use a single live region (for example `role="status"` or `aria-live="polite"`) for the answer area, per `accessibility.instructions.md`.
- Do not update the live region on every streamed token — that produces excessive, unusable announcements. Announce only meaningful status changes: generation started, generation complete, or an error — not each chunk.
- Keep the visual streaming text update separate from the live-region announcement; the visible text can update continuously while the announcement updates only at these status transitions.

## API keys and secrets

- LLM and embedding provider API keys must stay on the backend. The frontend calls the project's own backend endpoints; it never calls an LLM or embedding provider directly with a provider key.
- Any environment variable prefixed `VITE_` is inlined into the client bundle and is publicly visible in shipped JavaScript. Never put a secret, provider API key, or anything sensitive behind a `VITE_`-prefixed variable.
