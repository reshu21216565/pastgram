"use client";
import Link from "next/link";
import { heroSites, standardSites, cataloguedSites } from "@/content";

export function HeritageMap() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <header className="mb-6">
        <h1 className="font-serif text-3xl text-ink-900">India, remembered.</h1>
        <p className="mt-1 text-sm text-ink-900/70">
          Pick a heritage site. Follow your ancestors. Live the years.
        </p>
      </header>

      <section className="mb-8">
        <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
          Hero Sites · Full 14-day arcs
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {heroSites.map((b) => (
            <Link
              key={b.site.id}
              href={`/sites/${b.site.id}`}
              className="group rounded-xl border p-4 transition hover:scale-[1.02] hover:shadow-md"
              style={{
                borderColor: b.site.themeColors.primary,
                backgroundColor: b.site.themeColors.paper,
              }}
            >
              <div className="text-xs font-medium uppercase tracking-wide text-ink-900/60">
                {b.site.state} · {b.site.era.label}
              </div>
              <div
                className="mt-1 font-serif text-2xl font-semibold"
                style={{ color: b.site.themeColors.primary }}
              >
                {b.site.name}
              </div>
              <p className="mt-2 text-sm italic text-ink-900/75">
                {b.site.oneLineHook}
              </p>
              <div className="mt-3 text-xs text-ink-900/60">
                4 ancestors · 28 posts · 16 stories
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-amber-700/80">
          Standard Sites · 7-day arcs
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {standardSites.map((b) => (
            <Link
              key={b.site.id}
              href={`/sites/${b.site.id}`}
              className="rounded-xl border p-4 transition hover:scale-[1.02] hover:shadow-md"
              style={{
                borderColor: b.site.themeColors.primary,
                backgroundColor: b.site.themeColors.paper,
              }}
            >
              <div className="text-xs font-medium uppercase tracking-wide text-ink-900/60">
                {b.site.state} · {b.site.era.label}
              </div>
              <div
                className="mt-1 font-serif text-xl font-semibold"
                style={{ color: b.site.themeColors.primary }}
              >
                {b.site.name}
              </div>
              <p className="mt-2 text-sm italic text-ink-900/75">
                {b.site.oneLineHook}
              </p>
              <div className="mt-2 text-xs text-ink-900/60">
                {b.ancestors.length} ancestors · {b.posts.length} posts · {b.stories.length} stories
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-ink-900/50">
          Coming Soon · Catalogued
        </h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {cataloguedSites.map((s) => (
            <div
              key={s.id}
              className="rounded-lg border border-ink-100 bg-ink-50/40 p-3"
              title={s.oneLineHook}
            >
              <div className="text-xs text-ink-900/50">{s.state}</div>
              <div className="font-medium text-ink-900/80">{s.name}</div>
              <div className="mt-1 line-clamp-2 text-xs italic text-ink-900/50">
                {s.oneLineHook}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
