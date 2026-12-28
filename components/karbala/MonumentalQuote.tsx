import React from "react";

export default function MonumentalQuote() {
  return (
    <section className="py-16 sm:py-36 px-5 sm:px-10 border-b border-[var(--hairline)]">
      <div className="max-w-[1440px] mx-auto max-sm:text-center">
        <p data-m="zoom" className="font-arabic text-xl leading-loose sm:text-4xl text-[var(--crimson)] mb-6 sm:mb-8">
          كُلُّ يَوْمٍ عَاشُورَاء وَكُلُّ أَرْضٍ كَرْبَلَاء
        </p>

        <h2 data-m="up" className="font-display text-[1.75rem] sm:text-6xl lg:text-[5.5rem] font-medium tracking-[0.03em] leading-[1.04] text-[var(--ink)] max-w-6xl">
          EVERY DAY IS ASHURA.
          <br />
          <span className="text-[var(--gold)]">EVERY LAND IS KARBALA.</span>
        </h2>

        <div data-m="up" className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[var(--hairline)] max-w-4xl">
          <p className="font-editorial italic text-xl sm:text-2xl text-[var(--muted)]">
            Fourteen hundred years have passed, and our tears for Hazrat Imam Hussain are still fresh.
          </p>
          <span className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            Nainava · 10 Muharram 61 AH
          </span>
        </div>

        <figure data-m="up" className="mt-10 sm:mt-16 max-w-3xl max-sm:mx-auto sm:border-l-2 sm:border-[var(--crimson)] sm:pl-8">
          <blockquote className="font-editorial italic text-2xl sm:text-4xl leading-snug text-[var(--ink)]">
            &ldquo;Hussain is from me, and I am from Hussain. Allah loves whoever loves Hussain.&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[var(--crimson)]">
            Prophet Hazrat Muhammad ﵌ · Sunan al-Tirmidhi
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
