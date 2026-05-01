"use client";
import { useState } from "react";
import type { Story, Ancestor } from "@/content/types";
import { IllustratedFrame } from "./IllustratedFrame";

interface Props {
  stories: Story[];
  ancestors: Ancestor[];
  themeColors?: { primary: string; accent: string; paper: string };
}

export function StoriesRibbon({ stories, ancestors, themeColors }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const sorted = [...stories].sort((a, b) => a.day - b.day);
  const lookup = new Map(ancestors.map((a) => [a.id, a]));

  return (
    <>
      <div className="flex gap-3 overflow-x-auto px-4 py-3">
        {sorted.map((s, i) => {
          const a = lookup.get(s.ancestorId);
          return (
            <button
              key={i}
              type="button"
              aria-label={`Story by ${a?.name || s.ancestorId}, day ${s.day}`}
              onClick={() => setActive(i)}
              className="flex flex-none flex-col items-center gap-1"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-rose-400 p-0.5">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white font-serif text-lg font-semibold text-amber-900">
                  {(a?.name || "?")[0]}
                </div>
              </div>
              <span className="text-[10px] font-medium text-ink-900/60">
                Day {s.day}
              </span>
            </button>
          );
        })}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/80 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <div
            className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <IllustratedFrame
              prompt={sorted[active].imagePrompt}
              seed={`story-${sorted[active].ancestorId}-${sorted[active].day}`}
              themeColors={themeColors}
              aspect="tall"
            />
            <div className="p-4">
              <p className="font-serif text-lg leading-relaxed text-ink-900">
                {sorted[active].caption}
              </p>
              <p className="mt-3 text-xs text-ink-900/50">
                Day {sorted[active].day} ·{" "}
                {lookup.get(sorted[active].ancestorId)?.name}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
