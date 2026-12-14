import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import { cardToneClasses } from "@/lib/theme";
import type { CardTone } from "@/lib/theme";

interface CardProps {
  children: ReactNode;
  tone?: CardTone;
  className?: string;
}

export default function Card({
  children,
  tone = "outline",
  className,
}: CardProps) {
  return (
    <div className={cn("rounded-xl p-5", cardToneClasses[tone], className)}>
      {children}
    </div>
  );
}
