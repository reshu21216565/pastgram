import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SiteIntroDeck } from "@/components/SiteIntroDeck";
import { hampi } from "@/content/sites/hampi/site";

describe("<SiteIntroDeck />", () => {
  it("starts on the hero card", () => {
    render(<SiteIntroDeck site={hampi} onComplete={() => {}} />);
    expect(screen.getByText(hampi.intro[0].title)).toBeInTheDocument();
  });

  it("advances to the next card on click", async () => {
    const user = userEvent.setup();
    render(<SiteIntroDeck site={hampi} onComplete={() => {}} />);
    const next = screen.getByRole("button", { name: /next/i });
    await user.click(next);
    expect(screen.getByText(hampi.intro[1].title)).toBeInTheDocument();
  });

  it("calls onComplete after the final card", async () => {
    const user = userEvent.setup();
    let completed = false;
    render(
      <SiteIntroDeck site={hampi} onComplete={() => (completed = true)} />,
    );
    for (let i = 0; i < hampi.intro.length; i++) {
      const button = screen.queryByRole("button", { name: /next|begin|enter/i });
      if (button) await user.click(button);
    }
    expect(completed).toBe(true);
  });

  it("shows progress dots for all 5 cards", () => {
    render(<SiteIntroDeck site={hampi} onComplete={() => {}} />);
    const dots = screen.getAllByTestId(/intro-dot-/);
    expect(dots).toHaveLength(5);
  });
});
