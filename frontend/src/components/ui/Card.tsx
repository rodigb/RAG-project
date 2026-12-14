import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type CardTone = "outline" | "brand" | "raised";

interface CardProps {
  children: ReactNode;
  tone?: CardTone;
  className?: string;
}

const toneClasses: Record<CardTone, string> = {
  outline: "border border-gray-200 dark:border-gray-700",
  brand: "bg-brand-50 dark:bg-brand-950",
  raised:
    "border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900",
};

export default function Card({
  children,
  tone = "outline",
  className,
}: CardProps) {
  return (
    <div className={cn("rounded-xl p-5", toneClasses[tone], className)}>
      {children}
    </div>
  );
}
