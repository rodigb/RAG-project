import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AgentsIcon } from "./AgentsIcon";
import { ChatIcon } from "./ChatIcon";
import { DocumentsIcon } from "./DocumentsIcon";
import { EvaluationsIcon } from "./EvaluationsIcon";
import { SettingsIcon } from "./SettingsIcon";
import { UploadIcon } from "./UploadIcon";

describe.each([
  { name: "Chat", Icon: ChatIcon },
  { name: "Documents", Icon: DocumentsIcon },
  { name: "Agents", Icon: AgentsIcon },
  { name: "Evaluations", Icon: EvaluationsIcon },
  { name: "Settings", Icon: SettingsIcon },
  { name: "Upload", Icon: UploadIcon },
])("$name icon", ({ Icon }) => {
  it("uses the default size and is decorative", () => {
    const { container } = render(<Icon />);
    const icon = container.querySelector("svg");

    expect(icon).toHaveAttribute("width", "22");
    expect(icon).toHaveAttribute("height", "22");
    expect(icon).toHaveAttribute("aria-hidden", "true");
  });

  it("accepts size, className and accessible SVG props", () => {
    render(
      <Icon
        size={30}
        className="custom-icon"
        role="img"
        aria-label="Example icon"
        aria-hidden={false}
      />,
    );
    const icon = screen.getByRole("img", { name: "Example icon" });

    expect(icon).toHaveAttribute("width", "30");
    expect(icon).toHaveAttribute("height", "30");
    expect(icon).toHaveClass("custom-icon");
  });
});
