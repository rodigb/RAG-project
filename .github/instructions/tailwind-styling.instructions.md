---
description: Tailwind CSS v4 styling conventions for this project.
applyTo: "**/*.{tsx,css}"
---

# Tailwind Styling Instructions

This project uses **Tailwind CSS v4**. Do not use v3 patterns.

## Version-specific rules (v4, not v3)

- Tailwind v4 is CSS-first. There is no `tailwind.config.js`; do not create one. Theme customization lives in CSS using `@theme` in the project's main stylesheet:

```css
@import "tailwindcss";

@theme {
  --color-brand-500: oklch(0.6 0.15 250);
  --font-display: "Inter", sans-serif;
}
```

- Do not use v3-only APIs such as `theme()` in JS config, `corePlugins`, or the `content` array — v4 auto-detects source files.
- Reference custom theme values with the generated utility (e.g. a `--color-brand-500` token produces `bg-brand-500`), not inline arbitrary colors.

## Never build class names dynamically

- Never construct Tailwind class names from interpolated variables, such as `` `bg-${color}-500` `` or `` `p-${size}` ``. Tailwind's compiler scans source text for complete class strings; a dynamically built string won't be detected and the style will silently not exist in the build.
- Map each variant to a complete, statically written class string instead:

```tsx
const colorClasses: Record<"red" | "green" | "blue", string> = {
  red: "bg-red-500 text-white",
  green: "bg-green-500 text-white",
  blue: "bg-blue-500 text-white",
};

<div className={colorClasses[color]} />
```

## Conditional and overridable classes

- Use a `cn()` helper built on `clsx` and `tailwind-merge` for combining conditional classes and letting later classes override earlier conflicting ones:

```ts
// src/lib/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

```tsx
<button className={cn("rounded px-4 py-2", isActive && "bg-brand-500", className)} />
```

## Design tokens over arbitrary values

- Use theme tokens and existing utility scales (spacing, color, font-size steps) instead of arbitrary values like `w-[437px]` or `text-[#3a3a3a]`. Arbitrary values bypass the design system and make inconsistency easy to introduce.
- If a needed value doesn't exist, add it to `@theme` rather than reaching for an arbitrary value repeatedly.
- Avoid `@apply` outside of base/global styles (for example, in a reset or a single shared primitive). Don't use `@apply` as a way to avoid writing utility classes directly in components.

## Breakpoints and class ordering

- Write styles mobile-first: unprefixed utilities are the smallest-viewport style, and larger breakpoints (`sm:`, `md:`, `lg:`, `xl:`, `2xl:`) progressively override them.
- Class ordering is enforced by `prettier-plugin-tailwindcss` (configured in `frontend/.prettierrc.json`); do not hand-order classes or fight the formatter's output.

## Variant patterns

- For components with multiple visual variants (for example `Button` with `variant` and `size` props), use `cva` (`class-variance-authority`) to define the variant map instead of ad hoc conditionals:

```ts
import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva("rounded font-medium transition-colors", {
  variants: {
    variant: {
      primary: "bg-brand-500 text-white hover:bg-brand-600",
      secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-100",
    },
    size: {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-base",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
});

export type ButtonVariants = VariantProps<typeof buttonVariants>;
```

- Combine `cva` output with `cn()` when the component also accepts a `className` prop for one-off overrides.
