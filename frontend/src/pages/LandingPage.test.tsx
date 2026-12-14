import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import LandingPage from "./LandingPage";

describe("LandingPage", () => {
  it("presents the process and technology stack", () => {
    render(<LandingPage />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 2, name: "How it works" }),
    ).toBeInTheDocument();
    for (const name of [
      "Upload documents",
      "Ask a question",
      "Get answers with citations",
    ]) {
      expect(
        screen.getByRole("heading", { level: 3, name }),
      ).toBeInTheDocument();
    }
    const stack = screen.getByRole("region", { name: "Tech stack" });
    for (const name of [
      "React",
      "TypeScript",
      "Tailwind",
      "FastAPI",
      "Vector search",
    ]) {
      expect(within(stack).getByText(name)).toBeInTheDocument();
    }
  });

  it("moves focus to the process when activated with the keyboard", async () => {
    const user = userEvent.setup();
    render(<LandingPage />);
    const heading = screen.getByRole("heading", {
      level: 2,
      name: "How it works",
    });
    const scrollIntoView = vi.fn();
    heading.scrollIntoView = scrollIntoView;

    await user.tab();
    expect(
      screen.getByRole("button", { name: "See how it works" }),
    ).toHaveFocus();
    await user.keyboard("{Enter}");

    expect(heading).toHaveFocus();
    expect(scrollIntoView).toHaveBeenCalledOnce();
  });
});
