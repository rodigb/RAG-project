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
    expect(screen.getByRole("link", { name: "Knowledge Base" })).toHaveFocus();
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
    const chat = within(navigation).getByRole("link", { name: "Chat" });
    expect(chat).toHaveAttribute("aria-current", "page");
    expect(chat.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(
      within(navigation).getByRole("link", { name: "Knowledge Base" }),
    ).toHaveAttribute("href", "/knowledge-base");
    for (const name of ["Agents", "Evaluations", "Settings"]) {
      const item = within(navigation).getByRole("button", { name });
      expect(item).toBeDisabled();
      expect(item).toHaveAccessibleDescription("More sections coming soon.");
      expect(item.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    }
  });

  it("navigates to the example knowledge bases and back to chat", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/"] });
    render(<RouterProvider router={router} />);

    await user.tab();
    await user.tab();
    expect(screen.getByRole("link", { name: "Knowledge Base" })).toHaveFocus();
    await user.keyboard("{Enter}");

    expect(
      screen.getByRole("heading", { level: 1, name: "Knowledge Base" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Knowledge Base" }),
    ).toHaveAttribute("aria-current", "page");
    expect(
      screen.getByRole("heading", { name: "Company handbook" }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Product guides" }),
    ).toBeVisible();
    expect(
      screen.getByRole("button", { name: "Upload knowledge base" }),
    ).toBeDisabled();
    expect(
      screen.getByText(
        "Uploading is not available yet. The knowledge bases below are examples.",
      ),
    ).toBeVisible();

    await user.click(screen.getByRole("link", { name: "Chat" }));
    expect(
      screen.getByRole("heading", { level: 1, name: "Chat" }),
    ).toBeVisible();
  });
});
