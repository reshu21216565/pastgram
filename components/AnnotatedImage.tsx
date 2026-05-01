"use client";
import { useState } from "react";
import type { Annotation } from "@/content/types";
import { cn } from "@/lib/utils";
import { IllustratedFrame } from "./IllustratedFrame";

interface Props {
  prompt: string;
  imagePath?: string;
  annotations: Annotation[];
  seed?: string;
  themeColors?: { primary: string; accent: string; paper: string };
}

export function AnnotatedImage({
  prompt,
  imagePath,
  annotations,
  seed,
  themeColors,
}: Props) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <IllustratedFrame
      prompt={prompt}
      imagePath={imagePath}
      seed={seed}
      themeColors={themeColors}
      aspect="landscape"
    >
      {annotations.map((a, i) => (
        <button
          key={i}
          type="button"
          onClick={() => setActive(active === i ? null : i)}
          aria-label={`Annotation: ${a.label}`}
          className={cn(
            "absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-amber-500/90 shadow-md transition-all hover:scale-125",
            active === i ? "scale-125 ring-2 ring-amber-300" : "",
          )}
          style={{ left: `${a.x}%`, top: `${a.y}%` }}
        >
          <span className="text-xs font-bold text-white">{i + 1}</span>
        </button>
      ))}
      {active !== null && (
        <div className="absolute inset-x-2 bottom-2 rounded-lg bg-ink-900/90 p-3 text-sm text-white shadow-xl">
          <div className="mb-1 font-semibold">{annotations[active].label}</div>
          <p className="text-xs leading-snug text-white/90">
            {annotations[active].body}
          </p>
          {annotations[active].cite && (
            <div className="mt-1 text-[10px] italic text-white/60">
              {annotations[active].cite}
            </div>
          )}
        </div>
      )}
    </IllustratedFrame>
  );
}
