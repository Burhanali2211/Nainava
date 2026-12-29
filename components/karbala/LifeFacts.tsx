/**
 * A life in three arches, like the niches of a shrine: where it began, how it ended and where
 * the visitor goes today. Each has its own sign and colour, so it stays in the memory.
 */
type Fact = { label: string; value: string };

// A dawn star for birth, a drop for martyrdom, a crescent for passing and a dome for the grave
const SIGNS: Record<string, { colour: string; icon: React.ReactNode }> = {
  ولادت: {
    colour: "[--tone:var(--gold)]",
    icon: <path d="M12 2l2.2 4.7L19 5l-1.7 4.8L22 12l-4.7 2.2L19 19l-4.8-1.7L12 22l-2.2-4.7L5 19l1.7-4.8L2 12l4.7-2.2L5 5l4.8 1.7z" />,
  },
  شہادت: {
    colour: "[--tone:#9E1B1B] dark:[--tone:#E2574C]",
    icon: <path d="M12 2.5C9 7.5 5.5 11 5.5 15a6.5 6.5 0 0 0 13 0c0-4-3.5-7.5-6.5-12.5z" />,
  },
  وفات: {
    colour: "[--tone:#9E1B1B] dark:[--tone:#E2574C]",
    icon: <path d="M20 15.5A9 9 0 0 1 8.500 4a9 9 0 1 0 11.5 11.500z" />,
  },
  مدفن: {
    colour: "[--tone:#1C5B3C] dark:[--tone:#5FB88A]",
    icon: <path d="M11.4 1.5h1.2V4c3 1.600 5.900 4 5.900 7.500 0 1.300-.400 2.500-1.100 3.500H19v7h-4.500v-3.500a2.500 2.500 0 0 0-5 0V22H5v-7h1.600a6 6 0 0 1-1.100-3.500C5.500 8 8.400 5.600 11.400 4z" />,
  },
};
const OTHER = { colour: "[--tone:var(--gold)]", icon: SIGNS["ولادت"].icon };

export default function LifeFacts({ facts }: { facts: Fact[] }) {
  return (
    // On a phone one below another, joined by a thread; on wider screens side by side
    <dl dir="rtl" lang="ur" className="mt-8 mx-auto max-w-[17rem] sm:max-w-3xl flex flex-col sm:flex-row sm:items-stretch">
      {facts.map((f, i) => {
        const { colour, icon } = SIGNS[f.label] ?? OTHER;
        // The first part is the thing to remember (the date or the place); the rest explains it
        const [main, ...rest] = f.value.split("، ");
        return (
          <div key={f.label} className={`flex flex-col sm:flex-row sm:flex-1 sm:basis-0 ${colour}`}>
            {i > 0 && (
              <span aria-hidden className="self-center h-6 w-px sm:h-px sm:w-4 bg-[var(--gold)] opacity-60" />
            )}
            <div className="relative flex-1 flex flex-col items-center rounded-t-[999px] rounded-b-xl border border-[var(--card-border)] bg-[var(--card)] px-4 pt-5 pb-5 text-center shadow-[var(--card-shadow)]">
              {/* The inner line of the arch */}
              <span aria-hidden className="absolute inset-1.5 rounded-t-[999px] rounded-b-lg border border-[var(--tone)] opacity-30" />
              <span aria-hidden className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--tone)] shadow-md ring-4 ring-[color-mix(in_srgb,var(--tone)_18%,transparent)]">
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[var(--card)]">{icon}</svg>
              </span>
              <dt className="font-urdu mt-3 text-base text-[var(--tone)]">{f.label}</dt>
              <dd className="relative flex flex-col items-center">
                <span className="font-urdu text-2xl text-[var(--ink)]">{main}</span>
                {rest.length > 0 && <span className="font-urdu text-sm text-[var(--muted)]">{rest.join("، ")}</span>}
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
