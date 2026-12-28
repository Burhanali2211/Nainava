import React from "react";
import { ArrowUpRight } from "lucide-react";
import { BOOKS } from "@/lib/books-data";

/** swipe: on phones, lay the books out as a sideways row instead of a tall stack */
export default function BookShelf({ swipe = false }: { swipe?: boolean }) {
  return (
    <div
      className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-5 ${
        swipe ? "max-sm:flex max-sm:overflow-x-auto max-sm:snap-x max-sm:snap-mandatory no-scrollbar max-sm:-mx-5 max-sm:px-5 max-sm:scroll-px-5 max-sm:gap-3 max-sm:pt-1 max-sm:pb-6" : ""
      }`}
    >
      {BOOKS.map((b) => (
        <a key={b.href} href={b.href} target="_blank" rel="noopener noreferrer" className={`n-card group flex flex-col p-5 sm:p-6 ${swipe ? "max-sm:w-[72vw] max-sm:shrink-0 max-sm:snap-start" : ""}`}>
          <p dir="rtl" className="font-arabic text-2xl text-[var(--gold)] leading-[2] text-left"><bdi>{b.arabic}</bdi></p>
          <h3 className="mt-2 font-display text-xl group-hover:text-[var(--crimson)] transition-colors">{b.title}</h3>
          <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">{b.author}</p>
          <p className="mt-3 text-sm leading-relaxed">{b.line}</p>
          <span className="mt-auto pt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[var(--crimson)]">
            Read free on al-Islam.org <ArrowUpRight className="w-4 h-4" />
          </span>
        </a>
      ))}
    </div>
  );
}
