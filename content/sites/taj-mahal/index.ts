// Taj Mahal — full content bundle.
// Single import surface: site, ancestors, all posts, all stories, timeline.

import type { Post, Story, Ancestor, Site } from "../../types";
import tajMahal from "./site";
import tajMahalAncestors, { bishan, mehrunissa, karimBeg, razia } from "./ancestors";
import { bishanPosts, bishanStories } from "./bishan";
import { mehrunissaPosts, mehrunissaStories } from "./mehrunissa";
import { karimBegPosts, karimBegStories } from "./karim-beg";
import { raziaPosts, raziaStories } from "./razia";

export const tajMahalPosts: Post[] = [
  ...bishanPosts,
  ...mehrunissaPosts,
  ...karimBegPosts,
  ...raziaPosts,
];

export const tajMahalStories: Story[] = [
  ...bishanStories,
  ...mehrunissaStories,
  ...karimBegStories,
  ...raziaStories,
];

export const tajMahalFeed: Post[] = [...tajMahalPosts].sort((a, b) => {
  if (a.day !== b.day) return a.day - b.day;
  return a.ancestorId.localeCompare(b.ancestorId);
});

export interface TajMahalBundle {
  site: Site;
  ancestors: Ancestor[];
  posts: Post[];
  stories: Story[];
  feed: Post[];
}

export const tajMahalBundle: TajMahalBundle = {
  site: tajMahal,
  ancestors: tajMahalAncestors,
  posts: tajMahalPosts,
  stories: tajMahalStories,
  feed: tajMahalFeed,
};

export {
  tajMahal,
  tajMahalAncestors,
  bishan,
  mehrunissa,
  karimBeg,
  razia,
  bishanPosts,
  bishanStories,
  mehrunissaPosts,
  mehrunissaStories,
  karimBegPosts,
  karimBegStories,
  raziaPosts,
  raziaStories,
};

export default tajMahalBundle;
