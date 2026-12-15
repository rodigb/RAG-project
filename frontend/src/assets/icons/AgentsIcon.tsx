import type { FC } from "react";

import type { IconProps } from "./iconProps";

export const AgentsIcon: FC<IconProps> = ({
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
    <path d="M6 9h12v10H6V9Zm6 0V5m-2 0h4M9 13h.01M15 13h.01M9 16h6" />
  </svg>
);
