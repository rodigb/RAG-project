import type { FC } from "react";

import type { IconProps } from "./iconProps";

export const ChatIcon: FC<IconProps> = ({ size = 22, className, ...props }) => (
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
    <path d="M4 5h16v11H9l-5 4V5Z" />
  </svg>
);
