import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StoriesRibbon } from "@/components/StoriesRibbon";
import { hampaiahStories } from "@/content/sites/hampi/hampaiah";
import { hampaiah } from "@/content/sites/hampi/ancestors";

describe("<StoriesRibbon />", () => {
  it("renders one bubble per story", () => {
    render(
      <StoriesRibbon stories={hampaiahStories} ancestors={[hampaiah]} />,
    );
    const bubbles = screen.getAllByRole("button", { name: /story by/i });
    expect(bubbles).toHaveLength(hampaiahStories.length);
  });

  it("opens story content on click", async () => {
    const user = userEvent.setup();
    render(
      <StoriesRibbon stories={hampaiahStories} ancestors={[hampaiah]} />,
    );
    const first = screen.getAllByRole("button", { name: /story by/i })[0];
    await user.click(first);
    expect(screen.getByText(hampaiahStories[0].caption)).toBeInTheDocument();
  });
});
