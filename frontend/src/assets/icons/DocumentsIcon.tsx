import type { FC } from "react";

import type { IconProps } from "./iconProps";

export const DocumentsIcon: FC<IconProps> = ({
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
    <path d="M6 3h8l4 4v14H6V3Zm8 0v4h4M9 12h6M9 16h6" />
  </svg>
);
