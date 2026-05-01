"use client";
import { useEffect } from "react";
import Link from "next/link";
import type { Site, Ancestor, Post, Story } from "@/content/types";
import { Feed } from "@/components/Feed";
import { usePastgramStore } from "@/lib/store";

interface Props {
  site: Site;
  ancestors: Ancestor[];
  posts: Post[];
  stories: Story[];
}

export function FeedClient({ site, ancestors, posts, stories }: Props) {
  const progress = usePastgramStore((s) => s.siteProgress[site.id]);
  const advance = usePastgramStore((s) => s.advanceDay);
  const recordVisit = usePastgramStore((s) => s.recordVisit);
  const selectSite = usePastgramStore((s) => s.selectSite);

  useEffect(() => {
    selectSite(site.id);
    recordVisit();
  }, [selectSite, recordVisit, site.id]);

  const day = progress?.currentDay ?? 1;

  return (
    <>
      <nav className="sticky top-0 z-10 border-b border-ink-100 bg-ink-50/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-xl items-center justify-between px-4 py-3">
          <Link href="/sites" className="text-sm text-ink-900/60 hover:underline">
            ← All sites
          </Link>
          <div className="text-xs uppercase tracking-wider text-ink-900/60">
            Day {day} of 14
          </div>
          {day < 14 ? (
            <button
              type="button"
              onClick={advance}
              className="rounded-full bg-ink-900 px-4 py-1.5 text-sm font-semibold text-ink-50"
            >
              Next day →
            </button>
          ) : (
            <Link
              href="/vansh"
              className="rounded-full bg-amber-600 px-4 py-1.5 text-sm font-semibold text-white"
            >
              Memory book
            </Link>
          )}
        </div>
      </nav>

      <Feed
        site={site}
        ancestors={ancestors}
        posts={posts}
        stories={stories}
        upToDay={day}
      />
    </>
  );
}
