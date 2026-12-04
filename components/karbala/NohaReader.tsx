"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, EyeOff } from "lucide-react";
import CinemaNav from "./CinemaNav";
import CinemaFooter from "./CinemaFooter";
import Reveal from "./Reveal";
import { NOHA_COLLECTION, NohaItem } from "@/lib/editorial-data";

interface NohaReaderProps {
  noha: NohaItem;
}

export default function NohaReader({ noha }: NohaReaderProps) {
  const [showTranslation, setShowTranslation] = useState(true);
  const [selectedVerse, setSelectedVerse] = useState(0);

  const currentIdx = NOHA_COLLECTION.findIndex((n) => n.slug === noha.slug);
  const nextNoha = NOHA_COLLECTION[(currentIdx + 1) % NOHA_COLLECTION.length];
  const spotlightVerse = noha.verses[selectedVerse] || noha.verses[0];

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />

      {/* Full-Bleed Lyric-Image Hero Poster */}
      <section className="relative min-h-[82vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={noha.image}
            alt={noha.title}
            className="w-full h-full object-cover object-center animate-ambient-drift select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807] via-[#0A0807]/55 to-[#0A0807]/35" />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-16 sm:pb-24 pt-32">
          <Link
            href="/noha"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#F5EFE6]/75 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Noha & Marsiya</span>
          </Link>

          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D1A954] block mb-3">
            {noha.tradition} · {noha.era} · {noha.duration}
          </span>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#F5EFE6] tracking-[0.04em]">
            {noha.title}
          </h1>

          {/* Refrain overlaid on image */}
          <div className="mt-8 pt-8 border-t border-white/15 max-w-3xl">
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#D1A954] block mb-3">
              CENTRAL REFRAIN (MATLA)
            </span>
            <p dir="rtl" className="font-arabic text-3xl sm:text-5xl text-[#F5EFE6] leading-relaxed">
              {noha.refrainOriginal}
            </p>
            <p className="font-editorial italic text-xl sm:text-2xl text-[#D1A954] mt-3">
              {noha.refrainTransliteration}
            </p>
            <p className="text-sm sm:text-base text-[#F5EFE6]/80 mt-2">
              &ldquo;{noha.refrainTranslation}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Complete Stanzas + Sticky Lyric-Image Frame */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--hairline)] mb-12">
          <p className="text-sm text-[var(--muted)] max-w-2xl leading-relaxed">
            {noha.poeticContext}
          </p>
          <button
            type="button"
            onClick={() => setShowTranslation(!showTranslation)}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--hairline)] hover:border-[var(--ink)] text-xs uppercase tracking-[0.18em] transition-colors"
          >
            {showTranslation ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showTranslation ? "Hide Translation" : "Show Translation"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Stanza-by-Stanza Lyrics */}
          <div className="lg:col-span-7 divide-y divide-[var(--hairline)]">
            {noha.verses.map((verse, idx) => {
              const isFocused = idx === selectedVerse;
              return (
                <Reveal key={idx} delayMs={idx * 40}>
                  <button
                    type="button"
                    onClick={() => setSelectedVerse(idx)}
                    className={`w-full text-left py-8 sm:py-10 transition-opacity ${
                      isFocused ? "opacity-100" : "opacity-65 hover:opacity-100"
                    }`}
                  >
                    <span className="text-[11px] font-mono text-[var(--gold)] block mb-3">
                      COUPLET 0{idx + 1}
                    </span>
                    <p
                      dir="rtl"
                      className={`font-arabic text-3xl sm:text-4xl leading-[1.6] transition-colors ${
                        isFocused ? "text-[var(--crimson)]" : "text-[var(--ink)]"
                      }`}
                    >
                      {verse.original}
                    </p>
                    <p className="font-editorial italic text-xl sm:text-2xl text-[var(--ink)]/90 mt-4">
                      {verse.transliteration}
                    </p>
                    {showTranslation && (
                      <p className="text-sm sm:text-base text-[var(--muted)] mt-2">
                        {verse.translation}
                      </p>
                    )}
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Sticky Lyric-Image Visual Poster */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#0A0807] flex flex-col justify-between p-8 sm:p-10">
              <img
                src={noha.image}
                alt={noha.title}
                className="absolute inset-0 w-full h-full object-cover select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807]/95 via-[#0A0807]/50 to-[#0A0807]/40" />

              <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#D1A954]">
                <span>NAINAVA LYRIC PLATE</span>
                <span>0{selectedVerse + 1} / 0{noha.verses.length}</span>
              </div>

              <div className="relative z-10 space-y-4">
                <p dir="rtl" className="font-arabic text-3xl sm:text-4xl text-[#F5EFE6] leading-relaxed">
                  {spotlightVerse.original}
                </p>
                <p className="font-editorial italic text-xl text-[#D1A954]">
                  {spotlightVerse.transliteration}
                </p>
                <p className="text-xs sm:text-sm text-[#F5EFE6]/80 leading-relaxed">
                  &ldquo;{spotlightVerse.translation}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Noha Strip */}
      <section className="border-t border-[var(--hairline)] py-16 px-5 sm:px-10">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[var(--gold)] block mb-2">
              NEXT ELEGY
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
              {nextNoha.title}
            </h2>
          </div>
          <Link
            href={`/noha/${nextNoha.slug}`}
            className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--crimson)] hover:underline"
          >
            <span>Read Lyrics</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <CinemaFooter />
    </main>
  );
}
