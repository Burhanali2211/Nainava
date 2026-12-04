"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Copy, Check } from "lucide-react";
import CinemaNav from "./CinemaNav";
import CinemaFooter from "./CinemaFooter";
import Reveal from "./Reveal";
import LyricImagePoster from "./LyricImagePoster";
import { MANQABAT_COLLECTION, ManqabatItem } from "@/lib/manqabat-data";

interface ManqabatReaderProps {
  item: ManqabatItem;
}

export default function ManqabatReader({ item }: ManqabatReaderProps) {
  const [scriptView, setScriptView] = useState<"all" | "urdu" | "roman">("all");
  const [copied, setCopied] = useState(false);

  const idx = MANQABAT_COLLECTION.findIndex((m) => m.slug === item.slug);
  const nextItem = MANQABAT_COLLECTION[(idx + 1) % MANQABAT_COLLECTION.length];

  const handleCopyAll = () => {
    const body = item.stanzas
      .map((s) => `${s.urdu}\n${s.roman}\n${s.english}`)
      .join("\n\n");
    const full = `${item.title} (${item.year})\n${item.urduTitle}\n\n${item.refrainUrdu}\n${item.refrainRoman}\n\n${body}\n\n— NAINAVA`;
    navigator.clipboard?.writeText(full);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />

      {/* Full-Bleed Header */}
      <section className="relative min-h-[76vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover object-center animate-ambient-drift select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807] via-[#0A0807]/60 to-[#0A0807]/35" />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-14 sm:pb-20 pt-32">
          <Link
            href="/manqabat"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#F5EFE6]/75 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Manqabat (2022–2026)</span>
          </Link>

          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D1A954] block mb-2">
            {item.year} · {item.occasion} · {item.styleNote}
          </span>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#F5EFE6] tracking-[0.04em]">
            {item.title}
          </h1>

          <p dir="rtl" className="font-urdu text-3xl sm:text-4xl text-[#D1A954] mt-3 leading-[2.2]">
            {item.urduTitle}
          </p>

          <p className="mt-5 text-sm sm:text-base text-[#F5EFE6]/80 max-w-2xl leading-relaxed">
            {item.about}
          </p>
        </div>
      </section>

      {/* Main Split: Left Lyrics Reader, Right Downloadable HD Lyric Image */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-14 sm:py-24">
        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--hairline)] mb-12">
          <div className="flex items-center gap-4">
            {(
              [
                { id: "all", label: "Urdu + Roman + Meaning" },
                { id: "urdu", label: "Urdu Only" },
                { id: "roman", label: "Roman Urdu" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setScriptView(tab.id)}
                className={`text-xs uppercase tracking-[0.18em] pb-1.5 border-b-2 transition-colors ${
                  scriptView === tab.id
                    ? "border-[var(--crimson)] text-[var(--ink)] font-semibold"
                    : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCopyAll}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--hairline)] hover:border-[var(--ink)] text-xs uppercase tracking-[0.18em] transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[var(--gold)]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied All Lyrics" : "Copy All Lyrics"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Full Lyrics */}
          <div className="lg:col-span-7 space-y-12">
            {/* Refrain */}
            <div className="pb-10 border-b border-[var(--hairline)] space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[var(--crimson)] block">
                REFRAIN (MATLA)
              </span>
              {(scriptView === "all" || scriptView === "urdu") && (
                <p dir="rtl" className="font-urdu text-2xl sm:text-3xl text-[var(--ink)] leading-[2.4]">
                  {item.refrainUrdu}
                </p>
              )}
              {(scriptView === "all" || scriptView === "roman") && (
                <p className="font-editorial italic text-xl sm:text-2xl text-[var(--gold)]">
                  {item.refrainRoman}
                </p>
              )}
              {scriptView === "all" && (
                <p className="text-sm sm:text-base text-[var(--muted)]">
                  {item.refrainEnglish}
                </p>
              )}
            </div>

            {/* Stanzas */}
            <div className="divide-y divide-[var(--hairline)]">
              {item.stanzas.map((stanza, i) => (
                <Reveal key={i} delayMs={i * 40}>
                  <div className="py-8 sm:py-10 space-y-4">
                    <span className="text-[11px] font-mono text-[var(--gold)] block">
                      STANZA 0{i + 1}
                    </span>
                    {(scriptView === "all" || scriptView === "urdu") && (
                      <p
                        dir="rtl"
                        className="font-urdu text-2xl sm:text-3xl text-[var(--ink)] whitespace-pre-line leading-[2.5]"
                      >
                        {stanza.urdu}
                      </p>
                    )}
                    {(scriptView === "all" || scriptView === "roman") && (
                      <p className="font-editorial italic text-xl sm:text-2xl text-[var(--ink)]/90 whitespace-pre-line leading-relaxed">
                        {stanza.roman}
                      </p>
                    )}
                    {scriptView === "all" && (
                      <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                        {stanza.english}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: Sticky HD Lyric Image Plate & Downloader */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <LyricImagePoster item={item} />
          </div>
        </div>
      </section>

      {/* Next Manqabat */}
      <section className="border-t border-[var(--hairline)] py-16 px-5 sm:px-10">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[var(--gold)] block mb-2">
              NEXT MANQABAT · {nextItem.year}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
              {nextItem.title}
            </h2>
          </div>
          <Link
            href={`/manqabat/${nextItem.slug}`}
            className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--crimson)] hover:underline"
          >
            <span>Open Lyrics & Image</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <CinemaFooter />
    </main>
  );
}
