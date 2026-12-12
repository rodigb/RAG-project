---
description: Frontend testing conventions, including accessibility-focused test queries.
applyTo: "**/*.test.{ts,tsx}"
---

# Testing Instructions

This project tests with **Vitest**, **React Testing Library**, and `@testing-library/user-event`. Use **MSW (Mock Service Worker)** to mock network calls instead of mocking `fetch` or a data-fetching client directly.

## What to test

- Test observable behavior: what the user sees, what a screen reader would announce, and what happens after an interaction.
- Do not test implementation details: internal state, private function calls, component instance internals, or exact render counts.
- Avoid large, brittle snapshot tests for interactive UI. A targeted snapshot of genuinely static markup is fine; prefer explicit assertions for anything that changes with interaction or data.
- Write one behavior per test where practical; a failing test name should describe what broke.

## Querying elements

- Query interactive elements with `getByRole` and an accessible `name`. This makes a missing or incorrect role, or a lost accessible name, fail the test — not just a missing visual label.
- Query form fields with `getByLabelText` using the actual rendered (translated, if applicable) label text; do not assert against placeholder text or raw translation keys.
- Prefer role and label queries over `data-testid` for user-facing controls, so tests fail when semantic roles or accessible names regress. Reserve `data-testid` for elements with no reasonable accessible role or name (for example, a purely decorative wrapper used only for layout assertions).

## Keyboard coverage

- Cover important keyboard paths with `userEvent.keyboard`, including focus movement (Tab/Shift+Tab) and the keys used to operate the component (Enter, Space, Escape, arrow keys, as appropriate for its role).
- Use `userEvent.setup()` and `await` all interactions.
- Assert the resulting focus, state, or visible/announced behavior — not just that a key event was dispatched.

## Mocking network calls with MSW

- Define request handlers for the endpoints a test depends on, and prefer per-test handler overrides (`server.use(...)`) over broad global mocks that hide what a specific test actually exercises.
- Reset handlers between tests (`server.resetHandlers()`) so one test's mock doesn't leak into another.
- Mock at the network boundary (the HTTP request), not by mocking the data-fetching hook or client — this exercises the real request/response handling code, including loading and error states.

## Relationship to accessibility instructions

Accessibility requirements (contrast, focus, ARIA correctness) live in `accessibility.instructions.md`. This file covers how to verify them in automated tests; follow both together when testing user-facing components.
