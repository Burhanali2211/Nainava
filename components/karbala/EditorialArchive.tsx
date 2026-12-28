"use client";

import { photo } from "@/lib/photo";
import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ARCHIVE_FIGURES } from "@/lib/karbala-data";

export default function EditorialArchive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = ARCHIVE_FIGURES[activeIndex];

  return (
    <section id="archive" className="py-14 sm:py-36 px-5 sm:px-10">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Heading */}
        <div data-m="up" className="mb-7 sm:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--crimson)] block mb-2">
              HISTORICAL INDEX · 61 AH
            </span>
            <h2 className="font-display text-[1.75rem] sm:text-6xl font-medium tracking-[0.03em] text-[var(--ink)]">
              VOICES OF NAINAVA
            </h2>
          </div>
          <p className="text-sm text-[var(--muted)] max-w-md leading-relaxed">
            Some gave their lives. One gave her voice. Choose a name and listen.
          </p>
        </div>

        {/* Two-Column Editorial Split — Zero Generic Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-12 lg:gap-16 items-start">
          {/* Phones: swipeable names instead of the long list */}
          <div className="sm:hidden -mx-5 px-5 flex gap-2 overflow-x-auto no-scrollbar min-w-0">
            {ARCHIVE_FIGURES.map((person, idx) => (
              <button
                key={person.id}
                type="button"
                aria-pressed={idx === activeIndex}
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 px-4 py-2.5 rounded-full border text-xs font-semibold transition-colors ${
                  idx === activeIndex
                    ? "bg-[var(--crimson)] border-[var(--crimson)] text-white"
                    : "border-[var(--hairline)] text-[var(--muted)]"
                }`}
              >
                {person.name.replace(/\u00a0[\uFD47\uFD4D]$/, "").replace(/ (ibn|bint) .*/, "")}
              </button>
            ))}
          </div>

          {/* Left: Hairline Typographic Index */}
          <div className="max-sm:hidden lg:col-span-7 border-t border-[var(--hairline)]">
            {ARCHIVE_FIGURES.map((person, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={person.id}
                  type="button"
                  onMouseMove={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left py-7 sm:py-9 border-b border-[var(--hairline)] transition-all flex items-start justify-between gap-6 group ${
                    isSelected ? "opacity-100" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span className="text-xs font-mono tracking-widest text-[var(--gold)]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3
                        className={`font-display text-2xl sm:text-4xl font-medium tracking-[0.02em] transition-colors ${
                          isSelected ? "text-[var(--crimson)]" : "text-[var(--ink)]"
                        }`}
                      >
                        {person.name}
                      </h3>
                      <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[var(--muted)] mt-2">
                        {person.epithet} · {person.year}
                      </p>
                      {isSelected && (
                        <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed mt-4 max-w-xl">
                          {person.summary}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="font-arabic text-lg sm:text-xl text-[var(--gold)] hidden sm:block">
                      {person.arabicName}
                    </span>
                    <ArrowUpRight
                      className={`w-5 h-5 transition-transform ${
                        isSelected
                          ? "text-[var(--crimson)] translate-x-0.5 -translate-y-0.5"
                          : "text-[var(--muted)]"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Full-Bleed Atmospheric Frame & Testimony */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 min-w-0">
            <div data-m="zoom" className="n-media relative w-full aspect-[4/5] overflow-hidden bg-[var(--surface)]">
              <img
                key={active.id}
                {...photo(active.image)}
                alt={active.name}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807]/95 via-[#0A0807]/40 to-transparent" />

              <div key={`${active.id}-quote`} className="m-swap absolute inset-x-0 bottom-0 p-5 sm:p-10">
                <p className="font-arabic text-2xl text-[#D1A954] mb-3">
                  {active.arabicName}
                </p>
                <blockquote className="font-editorial italic text-xl sm:text-3xl text-[#F5EFE6] leading-snug">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
                <p className="text-xs uppercase tracking-[0.2em] text-[#F5EFE6]/70 mt-4">
                  — {active.name}
                </p>
              </div>
            </div>

            <div key={`${active.id}-story`} className="m-swap sm:hidden mt-4">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--crimson)]">
                {active.epithet} · {active.year}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{active.summary}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
