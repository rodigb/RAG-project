import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Card from "./Card";

describe("Card", () => {
  it("renders its children", () => {
    render(
      <Card>
        <h2>Card content</h2>
      </Card>,
    );

    expect(
      screen.getByRole("heading", { name: "Card content" }),
    ).toBeInTheDocument();
  });

  it("uses the outline tone by default", () => {
    render(<Card>Outline card</Card>);

    expect(screen.getByText("Outline card")).toHaveClass(
      "border",
      "border-gray-200",
      "dark:border-gray-700",
    );
  });

  it("applies the brand tone", () => {
    render(<Card tone="brand">Brand card</Card>);

    expect(screen.getByText("Brand card")).toHaveClass(
      "bg-brand-50",
      "dark:bg-brand-950",
    );
  });

  it("lets className override the base padding", () => {
    render(<Card className="p-8">Custom card</Card>);

    expect(screen.getByText("Custom card")).toHaveClass("p-8");
    expect(screen.getByText("Custom card")).not.toHaveClass("p-5");
  });
});
