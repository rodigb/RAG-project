---
name: frontend-development
description: >
  Design, implement, and test user-facing features with
  attention to usability, accessibility, and reliability.
  Use when implementing, styling, or testing UI in `frontend/`.
---

# Frontend Development

## Objective

Deliver clear, accessible, responsive user experiences that fit the existing application and behave reliably across loading, success, empty, and error states.

## Workflow

1. Read the relevant screens, components, routes, tests, and project instructions before changing code.
2. Identify the user goal, supported viewport sizes, interaction states, and acceptance criteria.
3. Follow the established framework, design system, component patterns, and styling conventions; do not introduce a new UI dependency without need.
4. Implement the smallest cohesive change, keeping presentation, state, and data access consistent with nearby code.
5. Handle loading, empty, validation, success, and failure states where applicable.
6. Verify keyboard interaction, semantic structure, accessible names, focus behavior, and responsive layout.
7. Run the narrowest relevant tests, lint, type-check, or build command available.

## Guidelines

- Prefer semantic HTML and native controls; use ARIA only when native semantics are insufficient.
- Ensure interactive controls are keyboard-operable and have clear labels and visible focus.
- Avoid communicating state through color alone; maintain readable contrast and text sizing.
- Prevent avoidable layout shifts and duplicate submissions.
- Keep user-provided content safely rendered; use established escaping and sanitization patterns.
- Do not invent product behavior or visual conventions when the repository provides an existing pattern.

## Completion criteria

- The requested user flow works, including relevant edge states.
- The change follows existing UI conventions and remains usable on supported viewport sizes.
- Relevant accessibility checks and automated tests pass, or any unavailable checks are reported.