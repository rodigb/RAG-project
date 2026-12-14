export type CardTone = "outline" | "brand" | "raised";

export const cardToneClasses: Record<CardTone, string> = {
  outline: "border border-gray-200 dark:border-gray-700",
  brand: "bg-brand-50 dark:bg-brand-950",
  raised:
    "border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900",
};
