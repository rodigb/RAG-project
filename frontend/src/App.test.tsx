import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { routes } from "@/routes";

describe("home screen", () => {
  it("shows a single keyboard-focusable button", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/"] });
    render(<RouterProvider router={router} />);

    expect(screen.getByRole("main")).toBeInTheDocument();
    const button = screen.getByRole("button", { name: "Button" });
    expect(screen.getAllByRole("button")).toHaveLength(1);
    await user.tab();
    expect(button).toHaveFocus();
  });
});
