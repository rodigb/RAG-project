---
description: Accessibility requirements for user-facing interfaces and interactions.
applyTo: "**/*.{html,css,ts,tsx}"
---

# Accessibility Instructions

Apply these requirements when creating or changing user-facing interfaces. Target WCAG 2.2 Level AA. Follow existing project patterns where they meet these requirements; do not assume that automated checks alone establish conformance.

## Semantics and structure

- Use native HTML elements for their intended purpose and preserve a logical heading hierarchy.
- Give every form control a programmatic label. Associate help and error text with the relevant control.
- Provide meaningful alternative text for informative images; use empty alternative text for decorative images.
- Use ARIA only when native HTML cannot express the required role or state. Keep ARIA names, roles, and states accurate and synchronized with the interface.
- Never replace a native `button`, `input`, `select`, or `textarea` with a `div` or `span` to achieve a visual style or interaction. Style the native control instead. Generic elements do not provide the native keyboard behavior, focusability, form participation, or semantics of these controls.

## Preserve accessible names and relationships

- Treat existing `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-controls`, `aria-expanded`, `aria-live`, and similar attributes as functional behavior. Preserve them during refactors; do not remove them, leave them empty, or break their referenced IDs.
- Preserve visible labels and native label associations such as `<label htmlFor={queryId}>` and the matching control `id`.
- If an interaction or component must change, retain equivalent accessible names, descriptions, relationships, and state. Remove or change an existing ARIA attribute only when it is demonstrably no longer needed, its replacement is correct, and the resulting behavior has been checked.

## React and TypeScript

- Use `htmlFor` on JSX labels and connect it to the control's `id`. Use React `useId()` or the project's established ID helper for unique label, description, and ARIA references.
- Keep accessible names and ARIA state in sync with React state. Use boolean expressions for boolean ARIA attributes, such as `aria-expanded={isOpen}`.
- For changing status text, use a persistent, appropriately scoped live region such as `role="status"` for routine updates. Reserve `role="alert"` for urgent messages; do not make large, frequently changing regions live.

## Keyboard and focus

- Make all interactive functionality available using a keyboard, with a logical focus order and no keyboard traps.
- Keep keyboard focus visible, and ensure focused content is not entirely hidden by sticky headers, footers, dialogs, or other author-created content.
- When opening a dialog or other modal interaction, move focus appropriately, contain it while modal, and restore it to the invoking control when closed.
- Do not use positive `tabindex` values to reorder navigation.
- Provide alternatives to dragging interactions, and do not require complex pointer gestures when a simple pointer or keyboard alternative is practical.

## Visual design, contrast, theme, and motion

- Meet WCAG 2.2 AA contrast requirements in both light and dark themes: at least 4.5:1 for normal text, 3:1 for large text (at least 24 CSS px regular or about 18.66 CSS px bold), and 3:1 for visual information needed to identify controls and interface states.
- Always provide a dark-theme variation with Tailwind `dark:` styles for each component and state, including hover, focus, disabled, and error states where present.
- Use text to communicate status, errors, and selection; never rely on color alone.
- Use Tailwind's `sr-only` utility for text that should be available to screen readers but visually hidden. Do not use `visibility: hidden` or `display: none` for screen-reader-only text; those remove content from the accessibility tree. Do not apply `sr-only` to interactive controls that should be visible and operable, except temporarily hidden links that become visible on focus.
- Keep keyboard focus visible with Tailwind `focus-visible:` styles in both themes; do not remove the browser outline without an equally visible replacement.
- Ensure layouts work at 200% browser zoom and at a 320 CSS pixel viewport without page-level horizontal scrolling or loss of content or functionality.
- Ensure pointer targets are at least 24 by 24 CSS pixels, or meet a WCAG 2.2 AA spacing or other applicable exception.
- Wrap non-essential animation and transitions in Tailwind's `motion-safe:` variant and disable or reduce them with `motion-reduce:` (for example, `motion-reduce:animate-none motion-reduce:transition-none`).
- Respect reduced-motion preferences and avoid content that flashes more than three times per second.

## Interaction and feedback

- Identify required fields, expected formats, and errors in text; do not rely on color or icons alone.
- Preserve entered data when validation fails where practical, and make errors easy to locate and understand.
- Announce important asynchronous status changes to assistive technology without moving focus unnecessarily.
- Ensure custom widgets implement the expected keyboard interactions and expose their current state.

## Tests

- In Testing Library tests, query interactive components with `getByRole` and an accessible `name`. This makes a missing role or lost accessible name fail the test.
- Query form fields with `getByLabelText` using the expected translated label for the active locale; do not test only placeholder text or translation keys. Use the project's translation setup or locale fixtures to assert the rendered label.
- Cover important keyboard paths with `userEvent.keyboard`, including focus movement and the keys used to operate the component (such as Enter, Space, Escape, or arrow keys where appropriate).
- Use `userEvent.setup()` and await keyboard interactions. Assert the resulting focus, state, or user-visible behavior, not only that a key event was dispatched.
- Prefer role and label queries over test IDs for user-facing controls so tests fail when semantic roles or accessible names regress.

## Verification

- Test changed flows with keyboard-only interaction; check focus order, visibility, and that focus is not obscured.
- Check that native controls remain native, accessible names are present, ARIA references resolve to existing IDs, and expanded/selected/error states match the interface.
- Use semantic and accessibility checks available in the project, and address relevant failures.
- Where practical, verify key flows with a screen reader, 200% browser zoom, and a 320 CSS pixel viewport; check that page-level horizontal scrolling is not introduced.
- Report checks that could not be performed; do not claim WCAG 2.2 AA conformance based only on a passing automated scan.
