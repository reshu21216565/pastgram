"use client";
import type { Post, ReactionType } from "@/content/types";
import { reactionGlyph } from "@/lib/utils";
import { usePastgramStore } from "@/lib/store";
import { postId as makePostId, totalReactions } from "@/lib/utils";
import { cn } from "@/lib/utils";

const REACTIONS: ReactionType[] = ["lotus", "lamp", "conch", "sword"];

export function ReactionBar({ post }: { post: Post }) {
  const id = makePostId(post);
  const myReaction = usePastgramStore((s) => s.myReactions[id]);
  const toggle = usePastgramStore((s) => s.toggleReaction);
  const total = totalReactions(post.reactions);

  return (
    <div className="flex items-center gap-1">
      {REACTIONS.map((r) => {
        const active = myReaction === r;
        return (
          <button
            key={r}
            type="button"
            aria-label={`React with ${r}`}
            aria-pressed={active}
            onClick={() => toggle(id, r)}
            className={cn(
              "rounded-full px-2.5 py-1 text-base transition-all hover:scale-110",
              active
                ? "bg-amber-100 ring-1 ring-amber-400"
                : "hover:bg-ink-100",
            )}
          >
            <span aria-hidden>{reactionGlyph[r]}</span>
          </button>
        );
      })}
      <span className="ml-2 text-xs text-ink-900/60">{total.toLocaleString()}</span>
    </div>
  );
}
