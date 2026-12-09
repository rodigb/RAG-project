---
description: Accessibility requirements for user-facing interfaces and interactions.
applyTo: '**/*.{html,css,js,jsx,ts,tsx,vue,svelte}'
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
- Preserve visible labels and native label associations such as `<label for="query">` and the matching control `id`.
- If an interaction or component must change, retain equivalent accessible names, descriptions, relationships, and state. Remove or change an existing ARIA attribute only when it is demonstrably no longer needed, its replacement is correct, and the resulting behavior has been checked.

Examples of useful patterns:

```html
<label for="query">Search documents</label>
<input id="query" aria-describedby="query-help">
<p id="query-help">Search titles and document contents.</p>
```

```html
<h2 id="filters-heading">Filters</h2>
<button type="button"
        aria-expanded="false"
        aria-controls="filters-panel">
  Show filters
</button>
<section id="filters-panel" aria-labelledby="filters-heading" hidden>
  <!-- Filter controls -->
</section>
```

Keep the example's `aria-expanded` value synchronized with the panel's visibility. A control's accessible name must describe its action; use `aria-label` when a visible label is not available, and do not provide an empty `aria-label`.

```html
<button type="button" aria-label="Close dialog">
  <svg aria-hidden="true" focusable="false"><!-- Close icon --></svg>
</button>
```

## Keyboard and focus

- Make all interactive functionality available using a keyboard, with a logical focus order and no keyboard traps.
- Keep keyboard focus visible, and ensure focused content is not entirely hidden by sticky headers, footers, dialogs, or other author-created content.
- When opening a dialog or other modal interaction, move focus appropriately, contain it while modal, and restore it to the invoking control when closed.
- Do not use positive `tabindex` values to reorder navigation.
- Provide alternatives to dragging interactions, and do not require complex pointer gestures when a simple pointer or keyboard alternative is practical.

## Visual presentation and motion

- Meet WCAG 2.2 AA contrast requirements: at least 4.5:1 for normal text, 3:1 for large text, and 3:1 for visual information needed to identify controls and interface states.
- Do not convey meaning through color alone.
- Support text resizing to 200% and reflow at a width equivalent to 320 CSS pixels without loss of content or functionality, except where two-dimensional layout is essential.
- Ensure pointer targets are at least 24 by 24 CSS pixels, or meet a WCAG 2.2 AA spacing or other applicable exception.
- Respect reduced-motion preferences and avoid content that flashes more than three times per second.

## Interaction and feedback

- Identify required fields, expected formats, and errors in text; do not rely on color or icons alone.
- Preserve entered data when validation fails where practical, and make errors easy to locate and understand.
- Announce important asynchronous status changes to assistive technology without moving focus unnecessarily.
- Ensure custom widgets implement the expected keyboard interactions and expose their current state.

## Verification

- Test changed flows with keyboard-only interaction; check focus order, visibility, and that focus is not obscured.
- Check that native controls remain native, accessible names are present, ARIA references resolve to existing IDs, and expanded/selected/error states match the interface.
- Use semantic and accessibility checks available in the project, and address relevant failures.
- Where practical, verify key flows with a screen reader, increased zoom, and a 320 CSS pixel viewport.
- Report checks that could not be performed; do not claim WCAG 2.2 AA conformance based only on a passing automated scan.
