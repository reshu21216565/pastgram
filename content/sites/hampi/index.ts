// Hampi — full content bundle.
// Single import surface for the app: site, ancestors, all posts, all stories, timeline.

import type { Post, Story, Ancestor, Site } from "../../types";
import hampi from "./site";
import hampiAncestors, { hampaiah, krishnaIyer, yusufBinAhmed, devi } from "./ancestors";
import { hampaiahPosts, hampaiahStories } from "./hampaiah";
import { deviPosts, deviStories } from "./devi";
import { krishnaIyerPosts, krishnaIyerStories } from "./krishna-iyer";
import { yusufPosts, yusufStories } from "./yusuf-bin-ahmed";

export const hampiPosts: Post[] = [
  ...hampaiahPosts,
  ...deviPosts,
  ...krishnaIyerPosts,
  ...yusufPosts,
];

export const hampiStories: Story[] = [
  ...hampaiahStories,
  ...deviStories,
  ...krishnaIyerStories,
  ...yusufStories,
];

// Build a chronological feed by sorting posts by day, then by ancestorId for stable order.
export const hampiFeed: Post[] = [...hampiPosts].sort((a, b) => {
  if (a.day !== b.day) return a.day - b.day;
  return a.ancestorId.localeCompare(b.ancestorId);
});

export interface HampiBundle {
  site: Site;
  ancestors: Ancestor[];
  posts: Post[];
  stories: Story[];
  feed: Post[];
}

export const hampiBundle: HampiBundle = {
  site: hampi,
  ancestors: hampiAncestors,
  posts: hampiPosts,
  stories: hampiStories,
  feed: hampiFeed,
};

export {
  hampi,
  hampiAncestors,
  hampaiah,
  krishnaIyer,
  yusufBinAhmed,
  devi,
  hampaiahPosts,
  hampaiahStories,
  deviPosts,
  deviStories,
  krishnaIyerPosts,
  krishnaIyerStories,
  yusufPosts,
  yusufStories,
};

export default hampiBundle;
