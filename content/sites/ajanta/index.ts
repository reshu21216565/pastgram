import type { Site, Ancestor, Post, Story } from "../../types";
import ajanta from "./site";
import ajantaAncestors from "./ancestors";
import { ajantaPosts, ajantaStories } from "./posts";

export interface AjantaBundle {
  site: Site;
  ancestors: Ancestor[];
  posts: Post[];
  stories: Story[];
  feed: Post[];
}

export const ajantaFeed: Post[] = [...ajantaPosts].sort((a, b) => {
  if (a.day !== b.day) return a.day - b.day;
  return a.ancestorId.localeCompare(b.ancestorId);
});

export const ajantaBundle: AjantaBundle = {
  site: ajanta,
  ancestors: ajantaAncestors,
  posts: ajantaPosts,
  stories: ajantaStories,
  feed: ajantaFeed,
};

export { ajanta, ajantaAncestors, ajantaPosts, ajantaStories };
export default ajantaBundle;
