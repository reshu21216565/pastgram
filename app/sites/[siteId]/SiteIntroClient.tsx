"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Site, Ancestor } from "@/content/types";
import { SiteIntroDeck } from "@/components/SiteIntroDeck";
import { AncestorCard } from "@/components/AncestorCard";
import { usePastgramStore } from "@/lib/store";

interface Props {
  site: Site;
  ancestors: Ancestor[];
}

export function SiteIntroClient({ site, ancestors }: Props) {
  const router = useRouter();
  const [phase, setPhase] = useState<"intro" | "select">("intro");
  const [chosen, setChosen] = useState<string | undefined>();
  const selectSite = usePastgramStore((s) => s.selectSite);
  const setPrimary = usePastgramStore((s) => s.setPrimaryAncestor);

  if (phase === "intro") {
    return <SiteIntroDeck site={site} onComplete={() => setPhase("select")} />;
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8">
      <header className="mb-6">
        <h2 className="font-serif text-2xl text-ink-900">
          Choose your ancestor
        </h2>
        <p className="mt-1 text-sm text-ink-900/70">
          You will follow one closely. The other three will appear in your feed —
          their lives intersect with yours.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        {ancestors.map((a) => (
          <AncestorCard
            key={a.id}
            ancestor={a}
            selected={chosen === a.id}
            onSelect={() => setChosen(a.id)}
          />
        ))}
      </div>

      <button
        type="button"
        disabled={!chosen}
        onClick={() => {
          if (!chosen) return;
          selectSite(site.id);
          setPrimary(site.id, chosen);
          router.push(`/sites/${site.id}/feed`);
        }}
        className="mt-6 w-full rounded-full bg-ink-900 px-6 py-3 font-semibold text-ink-50 shadow disabled:opacity-30"
      >
        {chosen ? "Begin Day 1 →" : "Pick an ancestor to continue"}
      </button>
    </div>
  );
}
