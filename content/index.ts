// Pastgram — master content index.
// All sites, ancestors, posts, stories accessible from a single import surface.

import type { Site, Ancestor, Post, Story } from "./types";
import hampiBundle from "./sites/hampi";
import tajMahalBundle from "./sites/taj-mahal";
import khajurahoBundle from "./sites/khajuraho";
import ajantaBundle from "./sites/ajanta";
import cataloguedSites from "./catalogued";

export type { Site, Ancestor, Post, Story } from "./types";

export interface SiteBundle {
  site: Site;
  ancestors: Ancestor[];
  posts: Post[];
  stories: Story[];
  feed: Post[];
}

// Hero sites — full 14-day arcs with 4 ancestors each.
export const heroSites: SiteBundle[] = [
  hampiBundle,
  tajMahalBundle,
  khajurahoBundle,
];

// Standard sites — condensed 7-day arcs with 3 ancestors each.
export const standardSites: SiteBundle[] = [ajantaBundle];

// Catalogued sites — site intros only, "Coming Soon" on the map.
export { cataloguedSites };

// Backward-compatibility / map view.
export const cataloguedSiteIds = cataloguedSites.map((s) => s.id);

// All playable bundles (hero + standard).
export const allBundles: SiteBundle[] = [...heroSites, ...standardSites];

// All posts across all bundles.
export const allPosts: Post[] = allBundles.flatMap((b) => b.posts);
export const allStories: Story[] = allBundles.flatMap((b) => b.stories);

// Lookup helpers.
export function getSiteById(id: string): SiteBundle | undefined {
  return allBundles.find((b) => b.site.id === id);
}

export function getCataloguedSite(id: string): Site | undefined {
  return cataloguedSites.find((s) => s.id === id);
}

export function getAncestorById(id: string): Ancestor | undefined {
  for (const bundle of allBundles) {
    const found = bundle.ancestors.find((a) => a.id === id);
    if (found) return found;
  }
  return undefined;
}

export function getPostsByAncestor(ancestorId: string): Post[] {
  return allPosts
    .filter((p) => p.ancestorId === ancestorId)
    .sort((a, b) => a.day - b.day);
}

export function getStoriesByAncestor(ancestorId: string): Story[] {
  return allStories
    .filter((s) => s.ancestorId === ancestorId)
    .sort((a, b) => a.day - b.day);
}

export function getEncountersFor(ancestorId: string): Post[] {
  return allPosts.filter((p) => p.encounterWith === ancestorId);
}

export {
  hampiBundle,
  tajMahalBundle,
  khajurahoBundle,
  ajantaBundle,
};
