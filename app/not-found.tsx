import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[100svh] w-full max-w-md flex-col items-center justify-center p-6 text-center">
      <h1 className="font-serif text-5xl text-ink-900">Lost.</h1>
      <p className="mt-2 italic text-ink-900/70">
        The path you took is no longer carved.
      </p>
      <Link
        href="/sites"
        className="mt-8 rounded-full bg-ink-900 px-6 py-3 text-sm font-semibold text-ink-50"
      >
        Return to the heritage map →
      </Link>
    </main>
  );
}
