import type { Ancestor } from "@/content/types";
import { cn } from "@/lib/utils";

interface Props {
  ancestor: Ancestor;
  selected?: boolean;
  onSelect?: () => void;
}

const ROLE_GLYPH: Record<string, string> = {
  worker: "🔨",
  noble: "📜",
  trader: "🐪",
  commoner: "🍚",
};

export function AncestorCard({ ancestor, selected, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "w-full rounded-xl border p-4 text-left transition",
        selected
          ? "border-amber-500 bg-amber-50 ring-2 ring-amber-300"
          : "border-ink-100 bg-white hover:border-amber-300",
      )}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="text-2xl" aria-hidden>
          {ROLE_GLYPH[ancestor.role] ?? "👤"}
        </span>
        <span className="rounded-full bg-ink-100 px-2 py-0.5 text-xs font-medium uppercase tracking-wide text-ink-900/60">
          {ancestor.role}
        </span>
      </div>
      <h3 className="font-serif text-lg font-semibold text-ink-900">
        {ancestor.name}
      </h3>
      <p className="text-xs italic text-ink-900/60">
        {ancestor.roleTitle} · age {ancestor.age}
      </p>
      <p className="mt-2 text-sm leading-snug text-ink-900/80">
        {ancestor.bio}
      </p>
      <p className="mt-2 text-xs italic text-ink-900/60">{ancestor.arcSummary}</p>
    </button>
  );
}
