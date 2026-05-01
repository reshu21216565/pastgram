import { describe, it, expect, beforeEach } from "vitest";
import { usePastgramStore, createInitialState } from "@/lib/store";

describe("usePastgramStore", () => {
  beforeEach(() => {
    usePastgramStore.setState(createInitialState());
  });

  it("starts with no current site selected", () => {
    expect(usePastgramStore.getState().currentSiteId).toBeUndefined();
  });

  it("selectSite sets the current site and resets day to 1", () => {
    usePastgramStore.getState().selectSite("hampi");
    expect(usePastgramStore.getState().currentSiteId).toBe("hampi");
    expect(usePastgramStore.getState().siteProgress.hampi?.currentDay).toBe(1);
  });

  it("selectSite preserves prior progress on re-entry", () => {
    usePastgramStore.getState().selectSite("hampi");
    usePastgramStore.getState().advanceDay();
    expect(usePastgramStore.getState().siteProgress.hampi?.currentDay).toBe(2);
    usePastgramStore.getState().selectSite("hampi");
    expect(usePastgramStore.getState().siteProgress.hampi?.currentDay).toBe(2);
  });

  it("advanceDay increments and caps at 14", () => {
    usePastgramStore.getState().selectSite("hampi");
    for (let i = 0; i < 20; i++) usePastgramStore.getState().advanceDay();
    expect(usePastgramStore.getState().siteProgress.hampi?.currentDay).toBe(14);
  });

  it("toggleReaction stores the chosen reaction per post", () => {
    usePastgramStore.getState().toggleReaction("hampaiah-1", "lotus");
    expect(usePastgramStore.getState().myReactions["hampaiah-1"]).toBe("lotus");
  });

  it("toggleReaction with the same value clears it", () => {
    usePastgramStore.getState().toggleReaction("hampaiah-1", "lotus");
    usePastgramStore.getState().toggleReaction("hampaiah-1", "lotus");
    expect(usePastgramStore.getState().myReactions["hampaiah-1"]).toBeUndefined();
  });

  it("savePost adds to the memory book", () => {
    usePastgramStore.getState().savePost("hampaiah-7");
    expect(usePastgramStore.getState().savedPostIds).toContain("hampaiah-7");
  });

  it("savePost is idempotent", () => {
    usePastgramStore.getState().savePost("hampaiah-7");
    usePastgramStore.getState().savePost("hampaiah-7");
    expect(usePastgramStore.getState().savedPostIds.filter((id) => id === "hampaiah-7")).toHaveLength(1);
  });

  it("recordDecision stores the chosen option", () => {
    usePastgramStore.getState().recordDecision("hampaiah-11", "accept");
    expect(usePastgramStore.getState().decisions["hampaiah-11"]).toBe("accept");
  });

  it("setPrimaryAncestor remembers the assigned ancestor for a site", () => {
    usePastgramStore.getState().selectSite("hampi");
    usePastgramStore.getState().setPrimaryAncestor("hampi", "devi");
    expect(usePastgramStore.getState().siteProgress.hampi?.primaryAncestorId).toBe("devi");
  });

  it("streak counts unique days the user has visited", () => {
    const today = new Date("2026-04-30");
    const tomorrow = new Date("2026-05-01");
    usePastgramStore.getState().recordVisit(today);
    usePastgramStore.getState().recordVisit(tomorrow);
    usePastgramStore.getState().recordVisit(tomorrow); // dedupe
    expect(usePastgramStore.getState().streak).toBe(2);
  });
});
