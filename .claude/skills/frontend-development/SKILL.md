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

## Reusable components

- **Rule of two:** the second time a styled element appears (same classes, same purpose), extract it. Don't extract one-off layout.
- **Where things go:**
- `src/components/ui/`: generic, app-agnostic primitives (Button, Card, Container, Eyebrow, Badge). No business logic, no data fetching.
- `src/components/<feature>/`: composed pieces for one feature (for example `landing/HowItWorksStep.tsx`).
- `src/pages/`: pages compose components; they should contain little raw styling.
- **Component API:**
- Accept the native element's props with `ComponentProps<"div">` (or `"button"`, etc.) and spread them, so `id`, `aria-*` and event handlers just work.
- Accept `className` for one-off tweaks, avoiding conflicting Tailwind utilities.
- Model visual differences as `cva` variants (`tone`, `size`), never as boolean props like `isBlue`.
- React 19 passes `ref` as a normal prop; don't use `forwardRef`.
- **Shared styles across elements:** when the same look is needed on different elements (a `<button>` and a router `<Link>`), export the `cva` function from its own file (`buttonVariants.ts`) and use it on both. Don't duplicate the classes.
- **Shared one-liners** such as the focus ring live as constants in `src/lib/styles.ts`.
- **Don't over-abstract:** no "god components" with 10+ props. If a variant needs very different markup, make it a separate component.
- **Each new primitive gets a test** for its accessible role/name and any supported `className` customization.

## Icons

- Place named SVG icon components in `src/assets/icons/`. Export each as a named `React.FC<IconProps>` with `size = 22` and `className`; apply the size to both dimensions and pass through SVG props.
- Icons are decorative by default (`aria-hidden="true"` and `focusable="false"`). When an icon conveys meaning on its own, provide an accessible name and override the decorative state.

```tsx
import type { FC } from "react";
import type { IconProps } from "./iconProps";

export const ExampleIcon: FC<IconProps> = ({ size = 22, className, ...props }) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    {...props}
  >
    <path d="M4 5h16v11H9l-5 4V5Z" />
  </svg>
);
```

## Workflow

1. Read the relevant screens, components, routes, tests, and project instructions before changing code.
2. Identify the user goal, supported viewport sizes, interaction states, and acceptance criteria.
3. Check `src/components/ui/` for an existing primitive (Button, Card, Container, Eyebrow, Badge…) before writing markup. Use or extend it rather than re-writing its classes.
4. Implement the smallest cohesive change. When the same element with the same classes appears a second time, extract it into a component before finishing (see "Reusable components").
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
