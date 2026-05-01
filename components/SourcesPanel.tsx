import type { Source } from "@/content/types";

export function SourcesPanel({ sources }: { sources: Source[] }) {
  return (
    <div
      data-testid="sources-panel"
      className="mt-3 rounded-lg border border-ink-100 bg-ink-50/60 p-3 text-sm"
    >
      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-900/60">
        Sources
      </div>
      <ul className="space-y-2">
        {sources.map((s, i) => (
          <li key={i} className="leading-snug">
            <span
              className={
                s.type === "primary"
                  ? "mr-2 inline-block rounded bg-emerald-600/10 px-1.5 py-0.5 text-xs font-medium text-emerald-800"
                  : "mr-2 inline-block rounded bg-amber-500/10 px-1.5 py-0.5 text-xs font-medium text-amber-800"
              }
            >
              {s.type === "primary" ? "Primary" : "Secondary"}
            </span>
            <span className="text-ink-900/80">{s.ref}</span>
            {s.quote && (
              <blockquote className="mt-1 border-l-2 border-amber-400 pl-2 text-xs italic text-ink-900/70">
                "{s.quote}"
              </blockquote>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
