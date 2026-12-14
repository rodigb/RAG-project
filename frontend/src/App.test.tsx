import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { routes } from "@/routes";

describe("chat screen", () => {
  it("shows a message area and an editable input", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/"] });
    render(<RouterProvider router={router} />);

    expect(screen.getByRole("region", { name: "Messages" })).toHaveTextContent(
      "Messages and responses will appear here.",
    );
    const input = screen.getByRole("textbox", { name: "Message" });
    await user.tab();
    expect(screen.getByRole("link", { name: "Chat" })).toHaveFocus();
    await user.tab();
    expect(input).toHaveFocus();
    await user.keyboard("Hello");
    expect(input).toHaveValue("Hello");
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    expect(screen.getByText("Sending is not available yet.")).toBeVisible();
  });

  it("shows Chat as the current page and marks future sections unavailable", () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/"] });
    render(<RouterProvider router={router} />);

    const navigation = screen.getByRole("navigation", {
      name: "Main navigation",
    });
    expect(
      within(navigation).getByRole("link", { name: "Chat" }),
    ).toHaveAttribute("aria-current", "page");
    for (const name of ["Documents", "Agents", "Evaluations", "Settings"]) {
      const item = within(navigation).getByRole("button", { name });
      expect(item).toBeDisabled();
      expect(item).toHaveAccessibleDescription("More sections coming soon.");
    }
  });
});
