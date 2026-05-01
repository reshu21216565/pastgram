import type { TruthLevel } from "@/content/types";
import { cn } from "@/lib/utils";

const META: Record<TruthLevel, { label: string; dot: string; tone: string }> = {
  documented: {
    label: "Documented",
    dot: "bg-emerald-600",
    tone: "Anchored to a primary source.",
  },
  plausible: {
    label: "Plausible",
    dot: "bg-amber-500",
    tone: "Consistent with the historical record; specific details inferred.",
  },
  dramatized: {
    label: "Dramatised",
    dot: "bg-rose-500",
    tone: "Imaginative bridging — names, dialogue, or feelings invented.",
  },
};

export function TruthSlider({ level }: { level: TruthLevel }) {
  const m = META[level];
  return (
    <div
      data-testid="truth-slider"
      data-truth-level={level}
      className="inline-flex items-center gap-1.5 text-xs text-ink-900/70"
      title={m.tone}
    >
      <span className={cn("h-2 w-2 rounded-full", m.dot)} aria-hidden />
      <span className="font-medium">{m.label}</span>
    </div>
  );
}
