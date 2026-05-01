"use client";
import type { Post, Ancestor, Site } from "@/content/types";
import { PostCard } from "./PostCard";
import { StoriesRibbon } from "./StoriesRibbon";
import type { Story } from "@/content/types";

interface Props {
  site: Site;
  ancestors: Ancestor[];
  posts: Post[];
  stories: Story[];
  upToDay?: number;
}

export function Feed({ site, ancestors, posts, stories, upToDay = 14 }: Props) {
  const lookup = new Map(ancestors.map((a) => [a.id, a]));

  const visiblePosts = [...posts]
    .filter((p) => p.day <= upToDay)
    .sort((a, b) => {
      if (a.day !== b.day) return a.day - b.day;
      return a.ancestorId.localeCompare(b.ancestorId);
    });
  const visibleStories = stories.filter((s) => s.day <= upToDay);

  return (
    <div className="mx-auto w-full max-w-xl">
      <header
        className="px-4 pb-2 pt-6"
        style={{ color: site.themeColors.primary }}
      >
        <h1 className="font-serif text-2xl">{site.name}</h1>
        <p className="text-xs italic text-ink-900/60">{site.oneLineHook}</p>
      </header>

      {visibleStories.length > 0 && (
        <StoriesRibbon
          stories={visibleStories}
          ancestors={ancestors}
          themeColors={site.themeColors}
        />
      )}

      <div className="space-y-6 px-4 py-4">
        {visiblePosts.map((p) => (
          <PostCard
            key={`${p.ancestorId}-${p.day}`}
            post={p}
            ancestorName={lookup.get(p.ancestorId)?.name ?? p.ancestorId}
            siteId={site.id}
            themeColors={site.themeColors}
          />
        ))}
      </div>
    </div>
  );
}
