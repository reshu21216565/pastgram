import { describe, it, expect } from "vitest";
import {
  allBundles,
  allPosts,
  allStories,
  getSiteById,
  getAncestorById,
  getPostsByAncestor,
  getStoriesByAncestor,
  getEncountersFor,
  heroSites,
} from "@/content";
import {
  validateContent,
  countByTruthLevel,
  validateAncestor,
  validatePost,
  validateSite,
} from "@/lib/validation";

describe("content shape", () => {
  it("has 3 hero bundles", () => {
    expect(heroSites).toHaveLength(3);
    expect(heroSites.map((b) => b.site.id)).toEqual([
      "hampi",
      "taj-mahal",
      "khajuraho",
    ]);
  });

  it("each hero has exactly 4 ancestors", () => {
    for (const bundle of heroSites) {
      expect(bundle.ancestors).toHaveLength(4);
    }
  });

  it("each hero has 28 main posts (4 ancestors × 7 days)", () => {
    for (const bundle of heroSites) {
      expect(bundle.posts).toHaveLength(28);
    }
  });

  it("each hero has 16 stories (4 ancestors × 4 stories)", () => {
    for (const bundle of heroSites) {
      expect(bundle.stories).toHaveLength(16);
    }
  });

  it("each hero site intro has exactly 5 cards", () => {
    for (const bundle of heroSites) {
      expect(bundle.site.intro).toHaveLength(5);
    }
  });
});

describe("post shape", () => {
  it("every post has the required day numbers (1, 3, 5, 7, 9, 11, 14)", () => {
    const expected = [1, 3, 5, 7, 9, 11, 14];
    for (const bundle of heroSites) {
      for (const ancestor of bundle.ancestors) {
        const days = getPostsByAncestor(ancestor.id)
          .map((p) => p.day)
          .sort((a, b) => a - b);
        expect(days).toEqual(expected);
      }
    }
  });

  it("every post has a non-empty caption in English", () => {
    for (const post of allPosts) {
      expect(post.caption.en).toBeTruthy();
      expect(post.caption.en.length).toBeGreaterThan(20);
    }
  });

  it("every post has at least 2 annotations", () => {
    for (const post of allPosts) {
      expect(post.annotations.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("every post has at least 1 source citation", () => {
    for (const post of allPosts) {
      expect(post.sources.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("every post has a valid truthLevel", () => {
    for (const post of allPosts) {
      expect(["documented", "plausible", "dramatized"]).toContain(post.truthLevel);
    }
  });

  it("annotation coordinates are between 0 and 100", () => {
    for (const post of allPosts) {
      for (const ann of post.annotations) {
        expect(ann.x).toBeGreaterThanOrEqual(0);
        expect(ann.x).toBeLessThanOrEqual(100);
        expect(ann.y).toBeGreaterThanOrEqual(0);
        expect(ann.y).toBeLessThanOrEqual(100);
      }
    }
  });
});

describe("story shape", () => {
  it("every story has the required day numbers (2, 6, 10, 13)", () => {
    const expected = [2, 6, 10, 13];
    for (const bundle of heroSites) {
      for (const ancestor of bundle.ancestors) {
        const days = getStoriesByAncestor(ancestor.id)
          .map((s) => s.day)
          .sort((a, b) => a - b);
        expect(days).toEqual(expected);
      }
    }
  });

  it("every story has a non-empty caption", () => {
    for (const story of allStories) {
      expect(story.caption).toBeTruthy();
      expect(story.caption.length).toBeGreaterThan(0);
    }
  });

  it("every story has a duration of 24 hours", () => {
    for (const story of allStories) {
      expect(story.durationHours).toBe(24);
    }
  });
});

describe("ancestor shape", () => {
  it("every ancestor has all 4 archetypes per site", () => {
    const expectedRoles = ["worker", "noble", "trader", "commoner"];
    for (const bundle of heroSites) {
      const roles = bundle.ancestors.map((a) => a.role).sort();
      expect(roles).toEqual([...expectedRoles].sort());
    }
  });

  it("every ancestor has at least 3 personality traits", () => {
    for (const bundle of heroSites) {
      for (const ancestor of bundle.ancestors) {
        expect(ancestor.personality.length).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("every ancestor's id appears as ancestorId on at least one post", () => {
    for (const bundle of heroSites) {
      for (const ancestor of bundle.ancestors) {
        const posts = getPostsByAncestor(ancestor.id);
        expect(posts.length).toBeGreaterThan(0);
      }
    }
  });
});

describe("cross-reference continuity", () => {
  it("every encounterWith field points to an existing ancestor", () => {
    for (const post of allPosts) {
      if (post.encounterWith) {
        const target = getAncestorById(post.encounterWith);
        expect(target, `${post.ancestorId} day ${post.day} encounters ${post.encounterWith}`).toBeDefined();
      }
    }
  });

  it("every cross-ancestor comment references a real ancestor", () => {
    for (const post of allPosts) {
      for (const comment of post.comments) {
        if (comment.authorAncestorId) {
          const target = getAncestorById(comment.authorAncestorId);
          expect(
            target,
            `comment by ${comment.authorAncestorId} on ${post.ancestorId} day ${post.day}`,
          ).toBeDefined();
        }
      }
    }
  });

  it("synchronised events on Day 7 have all 4 ancestors posting", () => {
    for (const bundle of heroSites) {
      const day7 = bundle.posts.filter((p) => p.day === 7);
      expect(day7).toHaveLength(4);
    }
  });

  it("synchronised events on Day 14 have all 4 ancestors posting", () => {
    for (const bundle of heroSites) {
      const day14 = bundle.posts.filter((p) => p.day === 14);
      expect(day14).toHaveLength(4);
    }
  });

  it("each ancestor has exactly one decision point at Day 11", () => {
    for (const bundle of heroSites) {
      for (const ancestor of bundle.ancestors) {
        const decisions = getPostsByAncestor(ancestor.id).filter((p) => p.decision);
        expect(decisions).toHaveLength(1);
        expect(decisions[0].day).toBe(11);
      }
    }
  });

  it("every decision has at least 2 options with consequences", () => {
    for (const post of allPosts) {
      if (post.decision) {
        expect(post.decision.options.length).toBeGreaterThanOrEqual(2);
        for (const option of post.decision.options) {
          expect(option.label).toBeTruthy();
          expect(option.consequence.length).toBeGreaterThan(40);
        }
      }
    }
  });
});

describe("truth slider calibration", () => {
  it("documented posts make up at most 40% of content (most posts are dramatised)", () => {
    const counts = countByTruthLevel(allPosts);
    const total = allPosts.length;
    expect(counts.documented / total).toBeLessThanOrEqual(0.4);
  });

  it("at least 5% of content is documented (anchored to real history)", () => {
    const counts = countByTruthLevel(allPosts);
    const total = allPosts.length;
    expect(counts.documented / total).toBeGreaterThanOrEqual(0.05);
  });

  it("Day 14 posts (the climax) are mostly documented or plausible", () => {
    const day14 = allPosts.filter((p) => p.day === 14);
    const grounded = day14.filter(
      (p) => p.truthLevel === "documented" || p.truthLevel === "plausible",
    );
    expect(grounded.length / day14.length).toBeGreaterThanOrEqual(0.4);
  });
});

describe("lookups", () => {
  it("getSiteById returns the right bundle", () => {
    const site = getSiteById("hampi");
    expect(site).toBeDefined();
    expect(site!.site.name).toBe("Hampi");
  });

  it("getSiteById returns undefined for unknown ids", () => {
    expect(getSiteById("atlantis")).toBeUndefined();
  });

  it("getAncestorById finds across all sites", () => {
    expect(getAncestorById("hampaiah")?.name).toBe("Hampaiah");
    expect(getAncestorById("bishan")?.name).toBe("Bishan Das");
    expect(getAncestorById("bhama")?.name).toBe("Bhama");
  });

  it("getEncountersFor returns posts where the ancestor is mentioned", () => {
    const encountersForDevi = getEncountersFor("devi");
    expect(encountersForDevi.length).toBeGreaterThan(0);
    for (const post of encountersForDevi) {
      expect(post.encounterWith).toBe("devi");
    }
  });
});

describe("schema validation (programmatic)", () => {
  it("validateContent passes for the live content", () => {
    const result = validateContent(allBundles);
    expect(result.errors, JSON.stringify(result.errors, null, 2)).toEqual([]);
    expect(result.ok).toBe(true);
  });

  it("validateAncestor catches missing fields", () => {
    const broken = { id: "x", siteId: "hampi" } as never;
    const errors = validateAncestor(broken);
    expect(errors.length).toBeGreaterThan(0);
  });

  it("validatePost catches truthLevel typos", () => {
    const broken = {
      day: 1,
      ancestorId: "hampaiah",
      date: { era: "CE", year: 1565 },
      imagePrompt: "x",
      caption: { en: "x" },
      annotations: [],
      comments: [],
      reactions: {},
      sources: [{ type: "primary", ref: "x" }],
      truthLevel: "trueish",
    } as never;
    const errors = validatePost(broken);
    expect(errors.some((e) => e.includes("truthLevel"))).toBe(true);
  });

  it("validateSite ensures intro has 5 cards", () => {
    const broken = {
      id: "x",
      name: "X",
      state: "X",
      unescoYear: 2000,
      tier: "hero",
      arcDays: 14,
      oneLineHook: "x",
      era: { start: 1, end: 2, label: "x" },
      coordinates: { lat: 0, lng: 0 },
      intro: [],
      themeColors: { primary: "#000", accent: "#000", paper: "#000" },
    } as never;
    const errors = validateSite(broken);
    expect(errors.some((e) => e.includes("5"))).toBe(true);
  });
});
