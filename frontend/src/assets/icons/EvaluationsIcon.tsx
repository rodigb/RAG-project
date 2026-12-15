import type { FC } from "react";

import type { IconProps } from "./iconProps";

export const EvaluationsIcon: FC<IconProps> = ({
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
    <path d="M4 20h16M6 17v-5m6 5V6m6 11V9" />
  </svg>
);
