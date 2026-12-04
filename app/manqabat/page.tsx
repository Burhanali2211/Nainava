"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, Image as ImageIcon } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import Reveal from "@/components/karbala/Reveal";
import { MANQABAT_COLLECTION } from "@/lib/manqabat-data";

const YEARS = ["All", "2026", "2025", "2024", "2023", "2022"] as const;
const OCCASIONS = [
  "All",
  "13 Rajab",
  "Eid-e-Ghadeer",
  "Shaban",
  "Imam Hussain",
  "Imam Raza",
] as const;

export default function ManqabatPage() {
  const [selectedYear, setSelectedYear] = useState<(typeof YEARS)[number]>("All");
  const [selectedOccasion, setSelectedOccasion] =
    useState<(typeof OCCASIONS)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = MANQABAT_COLLECTION.filter((item) => {
    const matchYear = selectedYear === "All" || item.year === selectedYear;
    const matchOccasion =
      selectedOccasion === "All" || item.occasion === selectedOccasion;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.urduTitle.includes(q) ||
      item.refrainRoman.toLowerCase().includes(q) ||
      item.occasion.toLowerCase().includes(q);
    return matchYear && matchOccasion && matchQuery;
  });

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />

      {/* Full-Bleed Golden Arches Hero */}
      <section className="relative min-h-[76vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/karbala/shrine-arches.jpg"
            alt="Golden morning light streaming through historic courtyard arches"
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
            URDU · ROMAN URDU · HD LYRIC IMAGES · 2022 – 2026
          </span>
          <p className="animate-hero-rise font-arabic text-3xl sm:text-4xl text-[#D1A954] mb-2">
            مَنْقَبَت وَقَصَائِد
          </p>
          <h1 className="animate-hero-rise-delay-1 font-display text-5xl sm:text-7xl lg:text-[6.5rem] font-semibold text-[#F5EFE6] tracking-[0.04em] leading-[0.95]">
            MANQABAT
          </h1>
          <p className="animate-hero-rise-delay-2 mt-4 text-sm sm:text-base text-[#F5EFE6]/80 max-w-xl leading-relaxed">
            Browse joyful praise poems for 13 Rajab, Shaban, Eid-e-Ghadeer, and Ahl-e-Bait from 2022 to 2026 — complete with Urdu script, Roman Urdu, simple English meaning, and downloadable HD lyric images.
          </p>
        </div>
      </section>

      {/* Year, Occasion & Search Filter Strip */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-8 border-b border-[var(--hairline)] space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Year Tabs */}
          <div className="flex flex-wrap items-center gap-5">
            {YEARS.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`text-xs uppercase tracking-[0.2em] pb-1.5 border-b-2 transition-colors ${
                  selectedYear === yr
                    ? "border-[var(--crimson)] text-[var(--ink)] font-semibold"
                    : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {yr}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, Urdu, occasion..."
              className="w-full pl-9 pr-3 py-2 bg-transparent border-b border-[var(--hairline)] focus:border-[var(--ink)] text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
            />
          </div>
        </div>

        {/* Occasion Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          {OCCASIONS.map((occ) => (
            <button
              key={occ}
              type="button"
              onClick={() => setSelectedOccasion(occ)}
              className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                selectedOccasion === occ
                  ? "border-[var(--gold)] text-[var(--gold)] bg-[var(--gold)]/10"
                  : "border-[var(--hairline)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {occ}
            </button>
          ))}
        </div>
      </section>

      {/* Borderless Editorial Manqabat Index */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-10 sm:py-16">
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-[var(--muted)]">
            No manqabat matches this filter. Try selecting &ldquo;All&rdquo; years or clearing your search.
          </p>
        ) : (
          <div className="divide-y divide-[var(--hairline)]">
            {filtered.map((item, idx) => (
              <Reveal key={item.slug} delayMs={idx * 40}>
                <Link
                  href={`/manqabat/${item.slug}`}
                  className="group py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  {/* Visual Preview Frame */}
                  <div className="lg:col-span-4 relative aspect-[16/10] overflow-hidden bg-[var(--surface)]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/60 backdrop-blur-sm text-[10px] font-mono uppercase tracking-widest text-[#D1A954]">
                      {item.year}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#F5EFE6]/90">
                      <span>{item.occasion}</span>
                      <span className="inline-flex items-center gap-1">
                        <ImageIcon className="w-3 h-3 text-[#D1A954]" />
                        Lyric Image
                      </span>
                    </div>
                  </div>

                  {/* Lyrics Preview */}
                  <div className="lg:col-span-6 space-y-2.5">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)] block">
                      {item.styleNote}
                    </span>
                    <h2 className="font-display text-2xl sm:text-4xl font-medium text-[var(--ink)] group-hover:text-[var(--crimson)] transition-colors">
                      {item.title}
                    </h2>
                    <p dir="rtl" className="font-arabic text-2xl text-[var(--gold)]">
                      {item.refrainUrdu}
                    </p>
                    <p className="font-editorial italic text-lg text-[var(--muted)]">
                      {item.refrainRoman}
                    </p>
                  </div>

                  {/* Open CTA */}
                  <div className="lg:col-span-2 flex lg:justify-end">
                    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[var(--crimson)]">
                      <span>Read & Image</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <CinemaFooter />
    </main>
  );
}
