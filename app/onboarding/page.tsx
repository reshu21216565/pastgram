import Link from "next/link";

const QUESTIONS = [
  { q: "Drawn to:", options: ["temples", "forts", "caves", "cities"] },
  {
    q: "Create with:",
    options: ["hands", "words", "numbers", "sound"],
  },
  {
    q: "In a crowd, you'd be:",
    options: ["leading", "observing", "listening", "arguing"],
  },
  {
    q: "Era pull:",
    options: ["ancient", "medieval", "early-modern", "surprise me"],
  },
  {
    q: "Climate:",
    options: ["mountains", "plains", "coast", "forest"],
  },
];

export default function OnboardingPage() {
  return (
    <main className="mx-auto flex min-h-[100svh] w-full max-w-md flex-col p-6">
      <header className="mb-8 mt-8 text-center">
        <h1 className="font-serif text-3xl text-ink-900">Find my ancestor</h1>
        <p className="mt-2 text-sm italic text-ink-900/70">
          1.4 billion of us. 5,000 years of stories. One is yours.
        </p>
      </header>

      <ol className="space-y-6">
        {QUESTIONS.map(({ q, options }, i) => (
          <li key={i}>
            <p className="mb-2 text-sm font-semibold text-ink-900">
              {i + 1}. {q}
            </p>
            <div className="flex flex-wrap gap-2">
              {options.map((o) => (
                <span
                  key={o}
                  className="rounded-full border border-ink-100 bg-white px-3 py-1.5 text-sm text-ink-900/80"
                >
                  {o}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <Link
        href="/sites"
        className="mt-10 rounded-full bg-ink-900 px-6 py-3 text-center text-sm font-semibold text-ink-50"
      >
        Skip — pick from the map →
      </Link>
      <p className="mt-3 text-center text-xs italic text-ink-900/40">
        Onboarding quiz logic ships in v2 — for now you choose from the heritage map.
      </p>
    </main>
  );
}
