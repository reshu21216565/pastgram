"use client";
import { useState } from "react";
import type { Site } from "@/content/types";
import { cn } from "@/lib/utils";
import { IllustratedFrame } from "./IllustratedFrame";

interface Props {
  site: Site;
  onComplete: () => void;
}

export function SiteIntroDeck({ site, onComplete }: Props) {
  const [index, setIndex] = useState(0);
  const card = site.intro[index];
  const isLast = index === site.intro.length - 1;

  const next = () => {
    if (isLast) onComplete();
    else setIndex((i) => i + 1);
  };
  const back = () => setIndex((i) => Math.max(0, i - 1));

  return (
    <div
      className="mx-auto flex min-h-[100svh] w-full max-w-2xl flex-col"
      style={{
        backgroundColor: site.themeColors.paper,
      }}
    >
      <div className="flex items-center justify-center gap-1.5 px-6 pt-6">
        {site.intro.map((_, i) => (
          <span
            key={i}
            data-testid={`intro-dot-${i}`}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === index ? "w-8 bg-ink-900" : "w-1.5 bg-ink-900/30",
            )}
          />
        ))}
      </div>

      <div
        key={index}
        className="flex flex-1 flex-col justify-between p-6 animate-fade-in"
      >
        <div className="mt-6">
          <div
            className="mb-2 text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: site.themeColors.primary }}
          >
            {card.kind}
          </div>
          <h1
            className="font-serif text-3xl leading-tight"
            style={{ color: site.themeColors.primary }}
          >
            {card.title}
          </h1>
          <p className="mt-4 whitespace-pre-line font-serif text-lg leading-relaxed text-ink-900/85">
            {card.body}
          </p>
          {card.meta && (
            <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {Object.entries(card.meta).map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-lg border border-ink-900/10 bg-white/40 p-3"
                >
                  <dt className="text-xs uppercase tracking-wide text-ink-900/60">
                    {k}
                  </dt>
                  <dd className="font-medium text-ink-900">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-8 w-full">
            <IllustratedFrame
              prompt={card.visualPrompt}
              imagePath={card.visualPath}
              seed={`${site.id}-${card.index}`}
              themeColors={site.themeColors}
              aspect="landscape"
              className="border border-ink-900/10 shadow-sm"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={back}
            disabled={index === 0}
            className="text-sm text-ink-900/60 disabled:opacity-30"
          >
            ← Back
          </button>
          <button
            type="button"
            onClick={next}
            className="rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:scale-105"
            style={{ backgroundColor: site.themeColors.primary }}
          >
            {isLast ? "Enter the story →" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
