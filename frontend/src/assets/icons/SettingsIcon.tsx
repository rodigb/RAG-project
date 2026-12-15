import type { FC } from "react";

import type { IconProps } from "./iconProps";

export const SettingsIcon: FC<IconProps> = ({
  size = 22,
  className,
  ...props
}) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    width={size}
    height={size}
    className={className}
    {...props}
  >
    <path d="M10 3h4l.5 2.5 2 .8 2.1-1.3 2 3.5-2 1.6v2.8l2 1.6-2 3.5-2.1-1.3-2 .8L14 21h-4l-.5-2.5-2-.8-2.1 1.3-2-3.5 2-1.6v-2.8l-2-1.6 2-3.5 2.1 1.3 2-.8L10 3Zm2 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
  </svg>
);
