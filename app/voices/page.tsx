"use client";

import { photo } from "@/lib/photo";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import { ARCHIVE_FIGURES } from "@/lib/karbala-data";

export default function VoicesPage() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = ARCHIVE_FIGURES[selectedIdx];

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />

      {/* Full-Bleed Architectural Header */}
      <section className="relative min-h-[72vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            {...photo("/images/karbala/shrine-arches.jpg")}
            alt="Historic Islamic courtyard arches bathed in golden morning light"
            className="w-full h-full object-cover object-center select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0807]/90 via-[#0A0807]/50 to-transparent" />
          <div
            className="absolute inset-x-0 bottom-0 h-48 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, var(--canvas) 0%, var(--scrim-mid) 50%, transparent 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-14 sm:pb-20 pt-36">
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D1A954] block mb-3">
            RECORDED TESTIMONY & SERMONS · 61 AH
          </span>
          <p className="font-arabic text-2xl sm:text-3xl text-[#D1A954] mb-2">
            أَصْوَاتُ نَيْنَوَى
          </p>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[6.5rem] font-semibold text-[#F5EFE6] tracking-[0.04em] leading-[0.95]">
            VOICES OF NAINAVA
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#F5EFE6]/80 max-w-xl leading-relaxed">
            The words, speeches, and steady courage of the family and friends who stood together at Karbala.
          </p>
        </div>
      </section>

      {/* Interactive Split Editorial Archive — Zero Boxy Cards */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Interactive Hairline Index */}
          <div className="lg:col-span-6 border-t border-[var(--hairline)]">
            {ARCHIVE_FIGURES.map((person, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  className={`w-full text-left py-7 border-b border-[var(--hairline)] transition-all flex items-start justify-between gap-6 ${
                    isSelected ? "opacity-100" : "opacity-55 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span className="text-xs font-mono text-[var(--gold)]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h2
                        className={`font-display text-2xl sm:text-3xl font-medium transition-colors ${
                          isSelected ? "text-[var(--crimson)]" : "text-[var(--ink)]"
                        }`}
                      >
                        {person.name}
                      </h2>
                      <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)] mt-1.5">
                        {person.epithet}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isSelected
                        ? "text-[var(--crimson)] translate-x-0.5 -translate-y-0.5"
                        : "text-[var(--muted)]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Reading Dossier & Full-Bleed Visual */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-8">
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-[var(--surface)]">
              <img
                key={current.id}
                {...photo(current.image)}
                alt={current.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807]/90 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#D1A954] block">
                    {current.role} · {current.year}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#F5EFE6] mt-1">
                    {current.name}
                  </h3>
                </div>
                <span className="font-arabic text-2xl text-[#D1A954]">
                  {current.arabicName}
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <blockquote className="font-editorial italic text-2xl sm:text-4xl text-[var(--ink)] leading-snug">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                {current.summary}
              </p>

              <div className="pt-5 border-t border-[var(--hairline)]">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--gold)] block mb-2">
                  Recorded Sermon / Historical Excerpt
                </span>
                <p className="font-editorial text-xl sm:text-2xl text-[var(--ink)]/90 leading-relaxed">
                  {current.sermonExcerpt}
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/watch/stand-of-karbala"
                  className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] font-semibold text-[var(--crimson)] hover:underline"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Main Documentary</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CinemaFooter />
    </main>
  );
}
