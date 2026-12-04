"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Play, Pause, ArrowUpRight, Copy, Check } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import Reveal from "@/components/karbala/Reveal";
import { NOHA_COLLECTION } from "@/lib/editorial-data";

const TRADITIONS = ["All", "Urdu", "Arabic", "Kashmiri & Persian"] as const;

export default function NohaPage() {
  const [filter, setFilter] = useState<(typeof TRADITIONS)[number]>("All");
  const [activeSlug, setActiveSlug] = useState(NOHA_COLLECTION[0].slug);
  const [verseIdx, setVerseIdx] = useState(0);
  const [isReciting, setIsReciting] = useState(false);
  const [copied, setCopied] = useState(false);

  const filtered =
    filter === "All"
      ? NOHA_COLLECTION
      : NOHA_COLLECTION.filter((n) => n.tradition === filter);

  const active =
    NOHA_COLLECTION.find((n) => n.slug === activeSlug) || NOHA_COLLECTION[0];

  useEffect(() => {
    setVerseIdx(0);
    setIsReciting(false);
  }, [activeSlug]);

  useEffect(() => {
    if (!isReciting) return;
    const id = window.setInterval(() => {
      setVerseIdx((prev) => (prev + 1) % active.verses.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [isReciting, active.verses.length]);

  const currentVerse = active.verses[verseIdx] || active.verses[0];

  const handleCopyVerse = () => {
    const text = `${currentVerse.original}\n${currentVerse.transliteration}\n"${currentVerse.translation}"\n— ${active.title} (NAINAVA)`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />

      {/* Full-Bleed Atmospheric Hero */}
      <section className="relative min-h-[76vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/karbala/ashura-lanterns.jpg"
            alt="Glowing brass lanterns in a Karbala architectural alcove"
            className="w-full h-full object-cover object-center animate-ambient-drift select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0807]/90 via-[#0A0807]/55 to-transparent" />
          <div
            className="absolute inset-x-0 bottom-0 h-48 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, var(--canvas) 0%, var(--scrim-mid) 50%, transparent 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-14 sm:pb-20 pt-36">
          <span className="animate-hero-rise text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D1A954] block mb-3">
            ORAL TRADITION · LYRICS & VISUAL ELEGIES
          </span>
          <p className="animate-hero-rise font-arabic text-3xl sm:text-4xl text-[#D1A954] mb-2">
            نَوْحَة وَمَرْثِيَة
          </p>
          <h1 className="animate-hero-rise-delay-1 font-display text-5xl sm:text-7xl lg:text-[6.5rem] font-semibold text-[#F5EFE6] tracking-[0.04em] leading-[0.95]">
            NOHA & MARSIYA
          </h1>
          <p className="animate-hero-rise-delay-2 mt-4 text-sm sm:text-base text-[#F5EFE6]/80 max-w-xl leading-relaxed">
            Classical Urdu, Arabic, and Kashmiri elegies preserved with original script, transliteration, English translation, and full-bleed lyric-image stages.
          </p>
        </div>
      </section>

      {/* Interactive Full-Bleed Lyric-Image Stage */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-10 sm:py-16">
        <Reveal>
          <div className="relative w-full min-h-[540px] sm:min-h-[620px] overflow-hidden bg-[#0A0807] flex flex-col justify-between">
            <img
              key={active.slug}
              src={active.image}
              alt={active.title}
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[8000ms] scale-105 select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807]/95 via-[#0A0807]/60 to-[#0A0807]/45" />

            {/* Top Stage Bar */}
            <div className="relative z-10 p-6 sm:p-10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D1A954] block">
                  LIVE LYRIC-IMAGE STAGE · {active.tradition}
                </span>
                <h2 className="font-display text-2xl sm:text-4xl text-[#F5EFE6] mt-1">
                  {active.title}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsReciting(!isReciting)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--crimson)] hover:opacity-90 text-white text-xs font-semibold uppercase tracking-[0.18em] rounded-sm transition-opacity"
                >
                  {isReciting ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{isReciting ? "Pause Cadence" : "Auto-Advance Verses"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyVerse}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-[#F5EFE6] border border-white/20 text-xs uppercase tracking-[0.16em] rounded-sm transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#D1A954]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline">{copied ? "Copied" : "Copy Verse"}</span>
                </button>
              </div>
            </div>

            {/* Center Monumental Overlaid Lyrics */}
            <div className="relative z-10 px-6 sm:px-14 py-8 text-center max-w-4xl mx-auto">
              <p
                dir="rtl"
                className="font-arabic text-3xl sm:text-5xl lg:text-6xl text-[#F5EFE6] leading-[1.45] drop-shadow"
              >
                {currentVerse.original}
              </p>
              <p className="font-editorial italic text-xl sm:text-3xl text-[#D1A954] mt-5">
                {currentVerse.transliteration}
              </p>
              <p className="text-sm sm:text-base text-[#F5EFE6]/85 mt-3 max-w-2xl mx-auto">
                &ldquo;{currentVerse.translation}&rdquo;
              </p>
            </div>

            {/* Bottom Verse Selector + Full Reader Link */}
            <div className="relative z-10 p-6 sm:p-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
              <div className="flex items-center gap-2">
                {active.verses.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setVerseIdx(i)}
                    aria-label={`View verse ${i + 1}`}
                    className={`h-1.5 transition-all ${
                      i === verseIdx
                        ? "w-10 bg-[#D1A954]"
                        : "w-4 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
                <span className="ml-3 text-[11px] font-mono text-[#F5EFE6]/70">
                  0{verseIdx + 1} / 0{active.verses.length}
                </span>
              </div>

              <Link
                href={`/noha/${active.slug}`}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#D1A954] hover:text-white transition-colors"
              >
                <span>Open Full Lyrics & Poster</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Tradition Filter Strip */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-8 pb-6 border-b border-[var(--hairline)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          {TRADITIONS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`text-xs uppercase tracking-[0.2em] pb-2 border-b-2 transition-colors ${
                filter === t
                  ? "border-[var(--crimson)] text-[var(--ink)] font-semibold"
                  : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono text-[var(--muted)]">
          {filtered.length} ELEGIES
        </span>
      </section>

      {/* Full-Width Hairline Noha Index (Zero Boxy Cards) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-10 sm:py-16">
        <div className="divide-y divide-[var(--hairline)]">
          {filtered.map((item, idx) => {
            const isCurrent = item.slug === active.slug;
            return (
              <Reveal key={item.slug} delayMs={idx * 45}>
                <div className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center group">
                  {/* Thumbnail Strip */}
                  <button
                    type="button"
                    onClick={() => setActiveSlug(item.slug)}
                    className="lg:col-span-3 relative aspect-[16/10] overflow-hidden bg-[var(--surface)] text-left"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors" />
                    <span className="absolute bottom-2.5 left-3 text-[10px] uppercase tracking-[0.2em] text-[#F5EFE6]">
                      {item.duration}
                    </span>
                  </button>

                  {/* Title & Refrain */}
                  <div className="lg:col-span-6 space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[var(--gold)]">
                      <span>{item.tradition}</span>
                      <span>·</span>
                      <span className="text-[var(--muted)]">{item.reciterNote}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveSlug(item.slug)}
                      className="text-left block"
                    >
                      <h3
                        className={`font-display text-2xl sm:text-4xl font-medium transition-colors ${
                          isCurrent
                            ? "text-[var(--crimson)]"
                            : "text-[var(--ink)] group-hover:text-[var(--crimson)]"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </button>

                    <p dir="rtl" className="font-arabic text-xl sm:text-2xl text-[var(--gold)]">
                      {item.refrainOriginal}
                    </p>
                    <p className="font-editorial italic text-lg text-[var(--muted)]">
                      &ldquo;{item.refrainTranslation}&rdquo;
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSlug(item.slug);
                        window.scrollTo({ top: 380, behavior: "smooth" });
                      }}
                      className="px-4 py-2 border border-[var(--hairline)] hover:border-[var(--ink)] text-xs uppercase tracking-[0.18em] transition-colors"
                    >
                      Preview Stage
                    </button>
                    <Link
                      href={`/noha/${item.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--crimson)] hover:opacity-90 text-white text-xs font-semibold uppercase tracking-[0.18em] transition-opacity"
                    >
                      <span>Full Lyrics</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CinemaFooter />
    </main>
  );
}
