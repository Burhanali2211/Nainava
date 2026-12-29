import Link from "next/link";
import { BIOGRAPHIES } from "@/lib/biographies";
import type { RecitationType } from "@/lib/recitations-data";

/** Blood red for Noha, green for Manqabat. */
export const accentFor = (type: RecitationType) =>
  type === "noha" ? "[--accent:#8E1414] dark:[--accent:#E2574C]" : "[--accent:#1C5B3C] dark:[--accent:#5FB88A]";

/** Mir Anis's lines, two to a row on wide screens. */
export function AnisVerse({ lines }: { lines: string[] }) {
  return (
    <figure className="mt-7 max-w-2xl mx-auto border-y border-[var(--hairline)] py-4 text-center">
      <blockquote className="font-urdu text-xl sm:text-2xl text-[var(--accent)]">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </blockquote>
      <figcaption className="font-urdu text-sm text-[var(--muted)]">میر ببر علی انیسؔ</figcaption>
    </figure>
  );
}

/** The life line: birth, martyrdom and resting place. */
export function LifeFacts({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    // On a phone one under another; on wider screens side by side
    <dl className="mt-7 max-w-3xl mx-auto flex flex-col sm:flex-row sm:justify-center gap-4 sm:gap-8 text-center">
      {facts.map((f) => (
        <div key={f.label} className="sm:flex-1">
          <dt className="font-urdu text-sm text-[var(--accent)]">{f.label}</dt>
          <dd className="font-urdu text-base text-[var(--ink)]">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The introduction above the recitations, the same for Noha and Manqabat. */
export default function PersonAbout({ slug, type }: { slug: string; type: RecitationType }) {
  const about = BIOGRAPHIES[slug];
  if (!about) return null;

  return (
    <section lang="ur" dir="rtl" aria-label="تعارف" className={`px-6 sm:px-10 pt-10 sm:pt-14 ${accentFor(type)}`}>
      <p className="font-urdu max-w-2xl mx-auto line-clamp-[10] text-center text-pretty text-lg sm:text-xl text-[var(--ink)]">
        {about.intro}
      </p>
      <p className="mt-3 text-center">
        <Link
          href={`/recitation/${type}/${slug}/about`}
          className="font-urdu inline-block text-lg text-[var(--accent)] underline underline-offset-8"
        >
          مزید پڑھیے
        </Link>
      </p>
      <AnisVerse lines={about.verse} />
      {about.facts && <LifeFacts facts={about.facts} />}
    </section>
  );
}
