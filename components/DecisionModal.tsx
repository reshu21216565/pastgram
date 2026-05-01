"use client";
import { useState } from "react";
import type { Decision } from "@/content/types";
import { usePastgramStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface Props {
  postId: string;
  decision: Decision;
  open: boolean;
  onClose: () => void;
}

export function DecisionModal({ postId, decision, open, onClose }: Props) {
  const recordDecision = usePastgramStore((s) => s.recordDecision);
  const previous = usePastgramStore((s) => s.decisions[postId]);
  const [chosen, setChosen] = useState<string | undefined>(previous);

  if (!open) return null;

  const chosenOption = chosen
    ? decision.options.find((o) => o.id === chosen)
    : undefined;

  const handleChoose = (id: string) => {
    setChosen(id);
    recordDecision(postId, id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="decision-title"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-ink-50 p-6 shadow-2xl">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-amber-700">
              Decision · Day 11
            </div>
            <h2 id="decision-title" className="font-serif text-xl text-ink-900">
              {decision.prompt}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close decision"
            onClick={onClose}
            className="rounded-full p-1 text-ink-900/50 hover:bg-ink-100"
          >
            ✕
          </button>
        </div>

        {!chosen && (
          <ul className="space-y-3">
            {decision.options.map((o) => (
              <li key={o.id}>
                <button
                  type="button"
                  onClick={() => handleChoose(o.id)}
                  className="w-full rounded-lg border border-ink-100 bg-white p-4 text-left transition hover:border-amber-400 hover:shadow"
                >
                  <span className="font-semibold text-ink-900">{o.label}</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {chosen && chosenOption && (
          <div className="rounded-lg border border-amber-400 bg-amber-50 p-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-amber-700">
              You chose
            </div>
            <div className="mb-3 font-semibold text-ink-900">
              {chosenOption.label}
            </div>
            <p className="text-sm leading-relaxed text-ink-900/80">
              {chosenOption.consequence}
            </p>
            <button
              type="button"
              onClick={onClose}
              className={cn(
                "mt-4 rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-ink-50 hover:bg-ink-900/90",
              )}
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
