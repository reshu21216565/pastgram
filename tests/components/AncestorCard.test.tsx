import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AncestorCard } from "@/components/AncestorCard";
import { hampaiah } from "@/content/sites/hampi/ancestors";

describe("<AncestorCard />", () => {
  it("renders name, role title, and bio", () => {
    render(<AncestorCard ancestor={hampaiah} />);
    expect(screen.getByText(hampaiah.name)).toBeInTheDocument();
    expect(screen.getByText(/Stone Carver/)).toBeInTheDocument();
    expect(screen.getByText(/grandfather/)).toBeInTheDocument();
  });

  it("calls onSelect when clicked", async () => {
    const user = userEvent.setup();
    let clicked = false;
    render(<AncestorCard ancestor={hampaiah} onSelect={() => (clicked = true)} />);
    await user.click(screen.getByText(hampaiah.name));
    expect(clicked).toBe(true);
  });

  it("renders with a selected style when selected=true", () => {
    const { container } = render(<AncestorCard ancestor={hampaiah} selected />);
    expect(container.firstElementChild?.className).toMatch(/amber-500/);
  });
});
