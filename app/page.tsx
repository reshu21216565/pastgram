import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-[100svh] w-full max-w-2xl flex-col items-center justify-center p-6 text-center">
      <h1 className="font-serif text-5xl leading-tight text-ink-900 sm:text-6xl">
        Pastgram
      </h1>
      <p className="mt-3 max-w-md text-lg italic text-ink-900/70">
        Your ancestor is posting.
      </p>

      <p className="mt-12 max-w-md text-base leading-relaxed text-ink-900/80">
        Follow people who lived and worked at India's UNESCO World Heritage
        Sites. Watch their days unfold. Decide for them. Leave them flowers.
      </p>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/sites"
          className="rounded-full bg-ink-900 px-8 py-3 text-base font-semibold text-ink-50 shadow transition hover:scale-105"
        >
          Open the heritage map
        </Link>
        <Link
          href="/onboarding"
          className="rounded-full border border-ink-900 px-8 py-3 text-base font-semibold text-ink-900 transition hover:bg-ink-100"
        >
          Find my ancestor
        </Link>
      </div>

      <p className="mt-16 text-xs text-ink-900/40">
        3 hero sites · 12 ancestors · 84 posts · 48 stories
      </p>
    </main>
  );
}
