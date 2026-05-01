import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PostCard } from "@/components/PostCard";
import { hampaiahPosts } from "@/content/sites/hampi/hampaiah";
import { usePastgramStore, createInitialState } from "@/lib/store";

const day1 = hampaiahPosts.find((p) => p.day === 1)!;
const day7 = hampaiahPosts.find((p) => p.day === 7)!;
const day11 = hampaiahPosts.find((p) => p.day === 11)!;

describe("<PostCard />", () => {
  beforeEach(() => {
    usePastgramStore.setState(createInitialState());
  });

  it("renders the caption text", () => {
    render(<PostCard post={day1} ancestorName="Hampaiah" siteId="hampi" />);
    expect(screen.getByText(/Twelve months on this wheel/i)).toBeInTheDocument();
  });

  it("renders the ancestor name and day badge", () => {
    render(<PostCard post={day1} ancestorName="Hampaiah" siteId="hampi" />);
    expect(screen.getByText("Hampaiah")).toBeInTheDocument();
    expect(screen.getByText(/Day 1/i)).toBeInTheDocument();
  });

  it("shows the truth slider with the post's truth level", () => {
    render(<PostCard post={day7} ancestorName="Hampaiah" siteId="hampi" />);
    expect(screen.getByTestId("truth-slider")).toHaveAttribute(
      "data-truth-level",
      day7.truthLevel,
    );
  });

  it("toggles a reaction when clicked", async () => {
    const user = userEvent.setup();
    render(<PostCard post={day1} ancestorName="Hampaiah" siteId="hampi" />);
    const lotusBtn = screen.getByRole("button", { name: /react with lotus/i });
    await user.click(lotusBtn);
    const postId = `${day1.ancestorId}-${day1.day}`;
    expect(usePastgramStore.getState().myReactions[postId]).toBe("lotus");
  });

  it("expands comments on demand", async () => {
    const user = userEvent.setup();
    render(<PostCard post={day1} ancestorName="Hampaiah" siteId="hampi" />);
    const expandBtn = screen.getByRole("button", { name: /show comments/i });
    expect(screen.queryByText(/Krishna Iyer/i)).not.toBeInTheDocument();
    await user.click(expandBtn);
    expect(screen.getByText(/Krishna Iyer/i)).toBeInTheDocument();
  });

  it("expands sources on demand", async () => {
    const user = userEvent.setup();
    render(<PostCard post={day1} ancestorName="Hampaiah" siteId="hampi" />);
    const sourcesBtn = screen.getByRole("button", { name: /sources/i });
    await user.click(sourcesBtn);
    const sourcesPanel = screen.getByTestId("sources-panel");
    expect(within(sourcesPanel).getByText(/George Michell/i)).toBeInTheDocument();
  });

  it("shows the decision button for posts with a decision", () => {
    render(<PostCard post={day11} ancestorName="Hampaiah" siteId="hampi" />);
    expect(screen.getByRole("button", { name: /decide now/i })).toBeInTheDocument();
  });

  it("does not show the decision button for posts without one", () => {
    render(<PostCard post={day1} ancestorName="Hampaiah" siteId="hampi" />);
    expect(
      screen.queryByRole("button", { name: /decide now/i }),
    ).not.toBeInTheDocument();
  });

  it("save button toggles saved state", async () => {
    const user = userEvent.setup();
    render(<PostCard post={day1} ancestorName="Hampaiah" siteId="hampi" />);
    const saveBtn = screen.getByRole("button", { name: /save to memory book/i });
    await user.click(saveBtn);
    const postId = `${day1.ancestorId}-${day1.day}`;
    expect(usePastgramStore.getState().savedPostIds).toContain(postId);
  });
});
