/**
 * A life at a glance, in one row on every screen: the day of birth, the day of martyrdom and
 * the resting place, set as large gold, red and green on one plate so they stay in mind. The
 * plate is light by day and dark by night.
 */
type Fact = { label: string; value: string; mark?: string };

const GOLD = "text-[var(--gold)] dark:text-[#E0B865]";
const RED = "text-[#9E1B1B] dark:text-[#F0685C]";
const GREEN = "text-[#1C5B3C] dark:text-[#6CC79A]";
const COLOURS: Record<string, string> = { ولادت: GOLD, شہادت: RED, وفات: RED, مدفن: GREEN };

/** Dates are kept in Urdu digits in the data; here they are shown as 0 to 9. */
const numerals = (text: string) => text.replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));

/** Splits "۲۱ رمضان ۴۰ ہجری، ..." into the day, the month and what is left to say. */
function read(value: string) {
  const [first, ...rest] = value.split("، ");
  // A number followed by "ہجری" is a year, not a day
  const dated = first.match(/^([۰-۹]+(?!\s*ہجری)|آخر)\s+(.+)$/);
  if (!dated) return { day: null, main: first, notes: rest };
  const [, day, after] = dated;
  const year = after.match(/^(.+?)\s+([۰-۹]+ ہجری)$/);
  return { day, main: year ? year[1] : after, notes: year ? [year[2], ...rest] : rest };
}

/** Where there is no day to show: a dome for a grave, otherwise an eight-pointed star. */
function Sign({ grave }: { grave: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-7 w-7 sm:h-9 sm:w-9 fill-none stroke-current stroke-[1.3] [stroke-linejoin:round] [stroke-linecap:round]">
      {grave ? (
        <path d="M12 2v3M12 5c-1 2-6 3.500-6 8.500 0 1.300.3 2.200.8 3h10.4c.5-.8.800-1.700.8-3C18 8.500 13 7 12 5zM4 22v-5.500h16V22M2.500 22h19M10 22v-2a2 2 0 0 1 4 0v2" />
      ) : (
        <path d="M5.600 5.600h12.800v12.800H5.600zM12 3l9 9-9 9-9-9z" />
      )}
    </svg>
  );
}

/** `full` adds the year, the place and other small lines; without it the plate stays short. */
export default function LifeFacts({ facts, full = false }: { facts: Fact[]; full?: boolean }) {
  return (
    <dl
      dir="rtl"
      lang="ur"
      className="mt-6 mx-auto flex max-w-2xl overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-[var(--card-shadow)]"
    >
      {facts.map((f) => {
        const { day, main, notes } = read(f.value);
        const grave = f.label === "مدفن";
        // A grave is always shown with its city
        const lines = grave ? [notes.join("، ")].filter(Boolean) : full ? notes : [];
        return (
          <div
            key={f.label}
            className={`relative flex min-w-0 flex-1 basis-0 flex-col items-center px-1.5 sm:px-4 pt-1.5 pb-2.5 text-center [&+&]:border-r [&+&]:border-[var(--hairline)] ${COLOURS[f.label] ?? GOLD}`}
          >
            <dt className="font-urdu text-sm sm:text-base">{f.label}</dt>
            <dd className="flex w-full flex-col items-center">
              <span className="flex h-10 sm:h-12 items-center justify-center">
                {day ? (
                  <span className={`!leading-none ${day === "آخر" ? "font-urdu text-2xl sm:text-3xl" : "font-sans font-bold text-3xl sm:text-4xl"}`}>{numerals(day)}</span>
                ) : (
                  <Sign grave={grave} />
                )}
              </span>
              <span className={`font-urdu text-[var(--ink)] text-balance ${main.length > 18 ? "text-sm sm:text-lg" : "text-base sm:text-xl"}`}>{numerals(main)}</span>
              {lines.map((n) => (
                <span key={n} className="font-urdu text-xs sm:text-sm text-[var(--muted)] text-balance">{numerals(n)}</span>
              ))}
              {f.mark && <span className="font-urdu text-[0.7rem] sm:text-xs text-[var(--muted)]">({f.mark})</span>}
            </dd>
            {/* A short stroke of the column's colour along the foot */}
            <span aria-hidden className="absolute bottom-0 h-[3px] w-10 rounded-t-full bg-current" />
          </div>
        );
      })}
    </dl>
  );
}
