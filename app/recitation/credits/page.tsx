import type { Metadata } from "next";
import Link from "next/link";
import { PERSONALITIES } from "@/lib/recitations-data";
import { SHRINE_CREDITS } from "@/lib/shrine-credits";

export const metadata: Metadata = { title: "Photo Credits — Recitations" };

export default function CreditsPage() {
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] px-5 sm:px-10 pt-32 pb-20">
      <div className="max-w-3xl mx-auto">
        <Link href="/recitation" className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)] hover:text-[var(--gold)]">
          ← Recitations
        </Link>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl">Photo Credits</h1>
        <p className="mt-3 text-[var(--muted)]">
          These card photographs are from Wikimedia Commons, resized and cropped to fit the page, under the licence shown.
        </p>
        <ul className="mt-10 divide-y divide-[var(--hairline)]">
          {SHRINE_CREDITS.map((c) => (
            <li key={c.slug} className="py-4">
              <p className="font-display">{PERSONALITIES.find((p) => p.slug === c.slug)?.name}</p>
              <p className="mt-1 text-sm text-[var(--muted)] break-words">
                <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--gold)]">
                  <bdi>{c.title}</bdi>
                </a>{" "}
                by <bdi>{c.author}</bdi> ·{" "}
                {c.licenseUrl ? (
                  <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--gold)]">
                    {c.license}
                  </a>
                ) : (
                  c.license
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
