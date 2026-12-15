import type { FC } from "react";

import type { IconProps } from "./iconProps";

export const UploadIcon: FC<IconProps> = ({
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
    <path d="M12 16V4m-4 4 4-4 4 4M5 15v4h14v-4" />
  </svg>
);
