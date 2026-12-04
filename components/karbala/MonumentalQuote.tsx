import React from "react";

export default function MonumentalQuote() {
  return (
    <section className="py-24 sm:py-36 px-5 sm:px-10 border-b border-[var(--hairline)]">
      <div className="max-w-[1440px] mx-auto">
        <p className="font-arabic text-2xl sm:text-4xl text-[var(--gold)] mb-6 sm:mb-8">
          كُلُّ يَوْمٍ عَاشُورَاء وَكُلُّ أَرْضٍ كَرْبَلَاء
        </p>

        <h2 className="font-display text-4xl sm:text-6xl lg:text-[5.5rem] font-medium tracking-[0.03em] leading-[1.04] text-[var(--ink)] max-w-6xl">
          EVERY DAY IS ASHURA.
          <br />
          <span className="text-[var(--crimson)]">EVERY LAND IS KARBALA.</span>
        </h2>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[var(--hairline)] max-w-4xl">
          <p className="font-editorial italic text-xl sm:text-2xl text-[var(--muted)]">
            A timeless reminder remembered across fourteen hundred years.
          </p>
          <span className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            Nainava · 10 Muharram 61 AH
          </span>
        </div>
      </div>
    </section>
  );
}
