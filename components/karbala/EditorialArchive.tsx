"use client";

import { photo } from "@/lib/photo";
import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ARCHIVE_FIGURES } from "@/lib/karbala-data";

export default function EditorialArchive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = ARCHIVE_FIGURES[activeIndex];

  return (
    <section id="archive" className="py-24 sm:py-36 px-5 sm:px-10">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Heading */}
        <div className="mb-14 sm:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--crimson)] block mb-2">
              HISTORICAL INDEX · 61 AH
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-medium tracking-[0.03em] text-[var(--ink)]">
              VOICES OF NAINAVA
            </h2>
          </div>
          <p className="text-sm text-[var(--muted)] max-w-md leading-relaxed">
            Click or hover over any name to read their story and famous words from Karbala.
          </p>
        </div>

        {/* Two-Column Editorial Split — Zero Generic Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Hairline Typographic Index */}
          <div className="lg:col-span-7 border-t border-[var(--hairline)]">
            {ARCHIVE_FIGURES.map((person, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={person.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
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
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-[var(--surface)]">
              <img
                key={active.id}
                {...photo(active.image)}
                alt={active.name}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807]/95 via-[#0A0807]/40 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                <p className="font-arabic text-2xl text-[#D1A954] mb-3">
                  {active.arabicName}
                </p>
                <blockquote className="font-editorial italic text-2xl sm:text-3xl text-[#F5EFE6] leading-snug">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
                <p className="text-xs uppercase tracking-[0.2em] text-[#F5EFE6]/70 mt-4">
                  — {active.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
