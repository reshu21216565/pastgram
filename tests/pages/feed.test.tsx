import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Feed } from "@/components/Feed";
import { hampiBundle } from "@/content/sites/hampi";
import { usePastgramStore, createInitialState } from "@/lib/store";

describe("<Feed /> integration", () => {
  beforeEach(() => {
    usePastgramStore.setState(createInitialState());
  });

  it("only shows posts up to the current day", () => {
    render(
      <Feed
        site={hampiBundle.site}
        ancestors={hampiBundle.ancestors}
        posts={hampiBundle.posts}
        stories={hampiBundle.stories}
        upToDay={3}
      />,
    );
    // Day 1 post present
    expect(screen.queryByTestId("post-hampaiah-1")).toBeInTheDocument();
    // Day 5 post not yet visible
    expect(screen.queryByTestId("post-hampaiah-5")).not.toBeInTheDocument();
  });

  it("renders 4 posts for Day 1 (one per ancestor)", () => {
    render(
      <Feed
        site={hampiBundle.site}
        ancestors={hampiBundle.ancestors}
        posts={hampiBundle.posts}
        stories={hampiBundle.stories}
        upToDay={1}
      />,
    );
    expect(screen.queryByTestId("post-hampaiah-1")).toBeInTheDocument();
    expect(screen.queryByTestId("post-devi-1")).toBeInTheDocument();
    expect(screen.queryByTestId("post-krishna-iyer-1")).toBeInTheDocument();
    expect(screen.queryByTestId("post-yusuf-bin-ahmed-1")).toBeInTheDocument();
  });

  it("renders all 28 posts when day=14", () => {
    render(
      <Feed
        site={hampiBundle.site}
        ancestors={hampiBundle.ancestors}
        posts={hampiBundle.posts}
        stories={hampiBundle.stories}
        upToDay={14}
      />,
    );
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(28);
  });

  it("renders the site name in the header", () => {
    render(
      <Feed
        site={hampiBundle.site}
        ancestors={hampiBundle.ancestors}
        posts={hampiBundle.posts}
        stories={hampiBundle.stories}
        upToDay={1}
      />,
    );
    expect(screen.getByRole("heading", { name: "Hampi" })).toBeInTheDocument();
  });
});
