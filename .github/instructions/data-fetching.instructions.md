---
description: Conventions for fetching data from the backend API.
applyTo: "frontend/**/*.{ts,tsx}"
---

# Data Fetching Instructions

## Library

- A data-fetching library has not been selected yet (candidates include TanStack Query, SWR, or plain custom hooks over `fetch`). Do not assume TanStack Query or any other library is already installed or configured.
- Whatever is chosen, every data-fetching call in the app must go through it consistently — do not mix ad hoc `fetch` calls with a library-based approach in the same codebase.
- When a library is selected, update this file with its name and the project-specific conventions (query key structure, cache configuration, etc.) before relying on agent-written code to follow them.

## API types

- Request and response types should ideally be shared with, or generated from, the backend's schema (for example, generated from the FastAPI OpenAPI schema) rather than hand-written twice and allowed to drift.
- Until a shared/generated type source exists, define request and response types next to the hook or module that calls the endpoint, and validate the response at the boundary per `typescript.instructions.md` (parse with a runtime schema rather than casting with `as`).

## Cancellation

- Pass an `AbortController` signal into every request that can outlive the component or hook that issued it.
- Abort the in-flight request in the effect/hook cleanup path so a component that unmounts or re-runs the effect does not apply a stale response or trigger a "set state on unmounted component" error.

## Required states

- Every query must have explicit handling for its loading, error, and empty-result states — do not assume data is populated just because loading has finished. Model this as a discriminated union per `typescript.instructions.md`, not independent booleans.
- Reuse one consistent presentation per state across the app (for example, one loading skeleton pattern, one error message pattern) rather than inventing new UI per screen.
