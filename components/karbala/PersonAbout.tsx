import { BIOGRAPHIES } from "@/lib/biographies";
import type { RecitationType } from "@/lib/recitations-data";

/**
 * A few lines about the personality, set straight onto the page: the words, then a small
 * life line from birth to resting place. Blood red for Noha, green for Manqabat.
 */
export default function PersonAbout({ slug, type }: { slug: string; type: RecitationType }) {
  const about = BIOGRAPHIES[slug];
  if (!about) return null;
  const accent =
    type === "noha"
      ? "[--accent:#8E1414] dark:[--accent:#E2574C]"
      : "[--accent:#1C5B3C] dark:[--accent:#5FB88A]";

  return (
    <section aria-label="Short life" className={`px-6 sm:px-10 pt-10 sm:pt-14 ${accent}`}>
      <p className="max-w-2xl mx-auto whitespace-pre-line text-center text-pretty font-editorial text-[1.05rem] sm:text-xl leading-relaxed text-[var(--ink)]">
        {about[type]}
      </p>
      {about.facts && (
        // On a phone the line runs downwards; on wider screens, across
        <ol className="mt-7 sm:mt-9 w-fit sm:w-full max-w-3xl mx-auto sm:grid sm:grid-cols-3">
          {about.facts.map((f, i) => (
            <li key={f.label} className="relative pl-6 pb-5 last:pb-0 sm:px-3 sm:pb-0 sm:pt-6 sm:text-center">
              {i < about.facts!.length - 1 && (
                <span aria-hidden className="absolute bg-[var(--accent)] opacity-30 left-[3.5px] top-2 -bottom-2 w-px sm:left-1/2 sm:top-[3.5px] sm:bottom-auto sm:w-full sm:h-px" />
              )}
              <span aria-hidden className="absolute left-0 top-1.5 sm:left-1/2 sm:top-0 sm:-translate-x-1/2 w-2 h-2 rotate-45 bg-[var(--accent)]" />
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">{f.label}</span>
              <span className="mt-0.5 block text-sm font-semibold text-[var(--ink)]">{f.value}</span>
              {f.note && <span className="block text-xs text-[var(--muted)]">{f.note}</span>}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
