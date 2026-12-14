import { render, screen } from "@testing-library/react";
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
    expect(input).toHaveFocus();
    await user.keyboard("Hello");
    expect(input).toHaveValue("Hello");
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    expect(screen.getByText("Sending is not available yet.")).toBeVisible();
  });
});
