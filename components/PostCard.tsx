"use client";
import { useState } from "react";
import type { Post } from "@/content/types";
import { ReactionBar } from "./ReactionBar";
import { TruthSlider } from "./TruthSlider";
import { CommentThread } from "./CommentThread";
import { SourcesPanel } from "./SourcesPanel";
import { AnnotatedImage } from "./AnnotatedImage";
import { DecisionModal } from "./DecisionModal";
import { usePastgramStore } from "@/lib/store";
import { postId as makePostId, formatHistoricalDate, cn } from "@/lib/utils";

interface Props {
  post: Post;
  ancestorName: string;
  siteId: string;
  themeColors?: { primary: string; accent: string; paper: string };
}

export function PostCard({ post, ancestorName, siteId, themeColors }: Props) {
  const id = makePostId(post);
  const [showComments, setShowComments] = useState(false);
  const [showSources, setShowSources] = useState(false);
  const [decisionOpen, setDecisionOpen] = useState(false);
  const saved = usePastgramStore((s) => s.savedPostIds.includes(id));
  const savePost = usePastgramStore((s) => s.savePost);
  const unsavePost = usePastgramStore((s) => s.unsavePost);

  return (
    <article
      data-testid={`post-${id}`}
      className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-sm"
    >
      <header className="flex items-center justify-between gap-3 border-b border-ink-100 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-200 font-serif text-base font-semibold text-amber-900">
            {ancestorName[0]}
          </div>
          <div>
            <div className="text-sm font-semibold text-ink-900">
              {ancestorName}
            </div>
            <div className="text-xs text-ink-900/60">
              <span className="font-medium">Day {post.day}</span>
              <span className="mx-1.5">·</span>
              <span>{formatHistoricalDate(post.date)}</span>
              <span className="mx-1.5">·</span>
              <span className="capitalize">{siteId.replace("-", " ")}</span>
            </div>
          </div>
        </div>
        <TruthSlider level={post.truthLevel} />
      </header>

      <AnnotatedImage
        prompt={post.imagePrompt}
        imagePath={post.imagePath}
        annotations={post.annotations}
        seed={`${post.ancestorId}-${post.day}`}
        themeColors={themeColors}
      />

      <div className="px-4 py-3">
        <p className="whitespace-pre-line font-serif text-base leading-relaxed text-ink-900/90">
          {post.caption.en}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-ink-100 px-4 py-2">
        <ReactionBar post={post} />
        <div className="flex items-center gap-1 text-sm">
          <button
            type="button"
            aria-label="Show comments"
            aria-expanded={showComments}
            onClick={() => setShowComments((v) => !v)}
            className="rounded-md px-2 py-1 text-ink-900/70 hover:bg-ink-100"
          >
            💬 {post.comments.length}
          </button>
          <button
            type="button"
            aria-label="Show sources"
            aria-expanded={showSources}
            onClick={() => setShowSources((v) => !v)}
            className="rounded-md px-2 py-1 text-ink-900/70 hover:bg-ink-100"
          >
            📜
          </button>
          <button
            type="button"
            aria-label={saved ? "Remove from memory book" : "Save to memory book"}
            aria-pressed={saved}
            onClick={() => (saved ? unsavePost(id) : savePost(id))}
            className={cn(
              "rounded-md px-2 py-1 hover:bg-ink-100",
              saved ? "text-amber-700" : "text-ink-900/70",
            )}
          >
            {saved ? "★" : "☆"}
          </button>
        </div>
      </div>

      {post.decision && (
        <div className="border-t border-amber-200 bg-amber-50 px-4 py-3">
          <div className="text-xs font-semibold uppercase tracking-wide text-amber-700">
            A choice
          </div>
          <p className="mt-1 text-sm text-ink-900/80">{post.decision.prompt}</p>
          <button
            type="button"
            onClick={() => setDecisionOpen(true)}
            className="mt-2 rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-ink-50 hover:bg-ink-900/90"
          >
            Decide now
          </button>
          <DecisionModal
            postId={id}
            decision={post.decision}
            open={decisionOpen}
            onClose={() => setDecisionOpen(false)}
          />
        </div>
      )}

      {showComments && (
        <div className="px-4 pb-4">
          <CommentThread comments={post.comments} />
        </div>
      )}
      {showSources && (
        <div className="px-4 pb-4">
          <SourcesPanel sources={post.sources} />
        </div>
      )}
    </article>
  );
}
