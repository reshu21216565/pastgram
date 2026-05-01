// Khajuraho — full content bundle.
// Single import surface: site, ancestors, all posts, all stories, timeline.

import type { Post, Story, Ancestor, Site } from "../../types";
import khajuraho from "./site";
import khajurahoAncestors, { gana, acharyaRamachandra, devasena, bhama } from "./ancestors";
import { ganaPosts, ganaStories } from "./gana";
import { bhamaPosts, bhamaStories } from "./bhama";
import { ramachandraPosts, ramachandraStories } from "./acharya-ramachandra";
import { devasenaPosts, devasenaStories } from "./devasena";

export const khajurahoPosts: Post[] = [
  ...ganaPosts,
  ...bhamaPosts,
  ...ramachandraPosts,
  ...devasenaPosts,
];

export const khajurahoStories: Story[] = [
  ...ganaStories,
  ...bhamaStories,
  ...ramachandraStories,
  ...devasenaStories,
];

export const khajurahoFeed: Post[] = [...khajurahoPosts].sort((a, b) => {
  if (a.day !== b.day) return a.day - b.day;
  return a.ancestorId.localeCompare(b.ancestorId);
});

export interface KhajurahoBundle {
  site: Site;
  ancestors: Ancestor[];
  posts: Post[];
  stories: Story[];
  feed: Post[];
}

export const khajurahoBundle: KhajurahoBundle = {
  site: khajuraho,
  ancestors: khajurahoAncestors,
  posts: khajurahoPosts,
  stories: khajurahoStories,
  feed: khajurahoFeed,
};

export {
  khajuraho,
  khajurahoAncestors,
  gana,
  acharyaRamachandra,
  devasena,
  bhama,
  ganaPosts,
  ganaStories,
  bhamaPosts,
  bhamaStories,
  ramachandraPosts,
  ramachandraStories,
  devasenaPosts,
  devasenaStories,
};

export default khajurahoBundle;
