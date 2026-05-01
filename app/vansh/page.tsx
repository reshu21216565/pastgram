"use client";
import Link from "next/link";
import { allPosts, getAncestorById } from "@/content";
import { usePastgramStore } from "@/lib/store";
import { postId as makePostId } from "@/lib/utils";

export default function VanshPage() {
  const saved = usePastgramStore((s) => s.savedPostIds);
  const decisions = usePastgramStore((s) => s.decisions);
  const streak = usePastgramStore((s) => s.streak);
  const visitDays = usePastgramStore((s) => s.visitDays);

  const savedPosts = allPosts.filter((p) => saved.includes(makePostId(p)));

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8">
      <header className="mb-6">
        <h1 className="font-serif text-3xl text-ink-900">Your Vansh</h1>
        <p className="mt-1 text-sm text-ink-900/70">
          Your memory book. The moments you have saved. The choices you have made.
        </p>
      </header>

      <section className="mb-8 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg border border-ink-100 bg-white p-3">
          <div className="text-2xl font-semibold text-amber-700">{streak}</div>
          <div className="text-xs text-ink-900/60">streak (days)</div>
        </div>
        <div className="rounded-lg border border-ink-100 bg-white p-3">
          <div className="text-2xl font-semibold text-amber-700">
            {savedPosts.length}
          </div>
          <div className="text-xs text-ink-900/60">memories saved</div>
        </div>
        <div className="rounded-lg border border-ink-100 bg-white p-3">
          <div className="text-2xl font-semibold text-amber-700">
            {Object.keys(decisions).length}
          </div>
          <div className="text-xs text-ink-900/60">decisions made</div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
          Saved Memories
        </h2>
        {savedPosts.length === 0 ? (
          <p className="rounded-lg border border-dashed border-ink-100 bg-white p-6 text-center text-sm italic text-ink-900/50">
            Nothing saved yet. Tap ☆ on a post to keep it here forever.
          </p>
        ) : (
          <ul className="space-y-3">
            {savedPosts.map((p) => {
              const a = getAncestorById(p.ancestorId);
              return (
                <li
                  key={makePostId(p)}
                  className="rounded-lg border border-ink-100 bg-white p-3"
                >
                  <div className="text-xs text-ink-900/50">
                    {a?.name} · Day {p.day} · {p.date.year} {p.date.era}
                  </div>
                  <p className="mt-1 text-sm italic leading-snug text-ink-900/80">
                    "{p.caption.en.slice(0, 160)}..."
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <Link
        href="/sites"
        className="block rounded-full bg-ink-900 px-6 py-3 text-center text-sm font-semibold text-ink-50"
      >
        Back to the heritage map →
      </Link>
    </main>
  );
}
