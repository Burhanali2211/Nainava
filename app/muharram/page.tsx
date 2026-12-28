import { photo } from "@/lib/photo";
import React from "react";
import Link from "next/link";
import { Play, MapPin, Clock, ArrowRight } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import { MUHARRAM_SEQUENCE } from "@/lib/karbala-data";

export const metadata = {
  title: "Muharram 61 AH — The Road to Nainava",
  description:
    "Chronological documentary chapters tracing the journey from Medina and Mecca to the plains of Nainava and the Day of Ashura.",
};

export default function MuharramPage() {
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />

      {/* Full-Bleed Cinema Hero */}
      <section className="relative min-h-[78vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            {...photo("/images/karbala/desert-tents.jpg")}
            alt="Desert encampment tents of Nainava at twilight"
            className="w-full h-full object-cover object-center select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0807]/85 via-[#0A0807]/50 to-transparent" />
          <div
            className="absolute inset-x-0 bottom-0 h-48 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, var(--canvas) 0%, var(--scrim-mid) 50%, transparent 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-16 sm:pb-24 pt-36">
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D1A954] block mb-3">
            CHRONOLOGY · RAJAB 60 AH — 10 MUHARRAM 61 AH
          </span>
          <p className="font-arabic text-2xl sm:text-3xl text-[#D1A954] mb-2">
            الطَّرِيقُ إِلَى نَيْنَوَى
          </p>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[6.5rem] font-semibold text-[#F5EFE6] tracking-[0.04em] leading-[0.96] max-w-4xl">
            THE ROAD TO NAINAVA
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#F5EFE6]/80 max-w-xl leading-relaxed">
            Six key stages following the caravan from the city of Medina to the open plains of Karbala.
          </p>
        </div>
      </section>

      {/* Editorial Full-Width Chapters — No Generic Cards */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24 space-y-24 sm:space-y-36">
        {MUHARRAM_SEQUENCE.map((chapter, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <article
              key={chapter.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center border-t border-[var(--hairline)] pt-14 sm:pt-20"
            >
              {/* Visual Frame */}
              <div
                className={`lg:col-span-7 relative overflow-hidden bg-[var(--surface)] aspect-[16/10] group ${
                  isReversed ? "lg:order-2" : ""
                }`}
              >
                <img
                  {...photo(chapter.image)}
                  alt={chapter.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-6 text-[11px] uppercase tracking-[0.24em] text-[#F5EFE6]/90">
                  {chapter.category} · {chapter.era}
                </span>
              </div>

              {/* Monumental Typographic Column */}
              <div className={`lg:col-span-5 ${isReversed ? "lg:order-1" : ""}`}>
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="cinema-numeral font-display font-bold text-6xl sm:text-7xl select-none">
                    0{chapter.number}
                  </span>
                  <span className="font-arabic text-xl sm:text-2xl text-[var(--gold)]">
                    {chapter.arabicTitle}
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[0.03em] text-[var(--ink)] leading-tight">
                  {chapter.title}
                </h2>

                <p className="font-editorial italic text-xl sm:text-2xl text-[var(--crimson)] mt-2">
                  {chapter.subtitle}
                </p>

                <p className="mt-5 text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                  {chapter.synopsis}
                </p>

                <p className="mt-4 text-xs sm:text-sm text-[var(--muted)]/85 leading-relaxed border-l-2 border-[var(--gold)] pl-4">
                  {chapter.historicalNote}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[var(--gold)]" />
                    {chapter.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[var(--gold)]" />
                    {chapter.duration}
                  </span>
                </div>

                <div className="mt-8">
                  <Link
                    href={`/watch/${chapter.id}`}
                    className="inline-flex items-center gap-2.5 px-6 py-3 bg-[var(--crimson)] hover:opacity-90 text-white text-xs font-semibold uppercase tracking-[0.18em] rounded-sm transition-opacity"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Watch {chapter.category}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <CinemaFooter />
    </main>
  );
}
