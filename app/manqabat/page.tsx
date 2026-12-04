"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Search,
  Image as ImageIcon,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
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
  "Hazrat Abbas",
  "Imam Raza",
  "Imam Mehdi",
  "Bibi Fatima",
  "Imam Hasan",
] as const;

const ITEMS_PER_PAGE = 10;

export default function ManqabatPage() {
  const [selectedYear, setSelectedYear] = useState<(typeof YEARS)[number]>("All");
  const [selectedOccasion, setSelectedOccasion] =
    useState<(typeof OCCASIONS)[number]>("All");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const listTopRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MANQABAT_COLLECTION.filter((item) => {
      const matchYear = selectedYear === "All" || item.year === selectedYear;
      const matchOccasion =
        selectedOccasion === "All" || item.occasion === selectedOccasion;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.urduTitle.includes(q) ||
        item.refrainUrdu.includes(q) ||
        item.refrainRoman.toLowerCase().includes(q) ||
        item.occasion.toLowerCase().includes(q) ||
        item.year.includes(q) ||
        item.stanzas.some(
          (s) => s.roman.toLowerCase().includes(q) || s.urdu.includes(q)
        );
      return matchYear && matchOccasion && matchQuery;
    });
  }, [selectedYear, selectedOccasion, query]);

  // Reset to page 1 whenever filters or search change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedYear, selectedOccasion, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page: number) => {
    const target = Math.min(Math.max(1, page), totalPages);
    setCurrentPage(target);
    listTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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
            {MANQABAT_COLLECTION.length} MANQABATS · NOTO NASTALIQ URDU · LYRIC IMAGES · 2022 – 2026
          </span>
          <p dir="rtl" className="animate-hero-rise font-urdu text-3xl sm:text-4xl text-[#D1A954] mb-3 leading-[2]">
            منقبت و قصائد
          </p>
          <h1 className="animate-hero-rise-delay-1 font-display text-5xl sm:text-7xl lg:text-[6.5rem] font-semibold text-[#F5EFE6] tracking-[0.04em] leading-[0.95]">
            MANQABAT
          </h1>
          <p className="animate-hero-rise-delay-2 mt-4 text-sm sm:text-base text-[#F5EFE6]/80 max-w-xl leading-relaxed">
            Browse {MANQABAT_COLLECTION.length} praise poems from 2022 to 2026 — complete with Noto Nastaliq Urdu lyrics, Roman Urdu, simple English meaning, and dedicated lyric images.
          </p>
        </div>
      </section>

      {/* Year, Occasion & Live Search Filter Strip */}
      <div ref={listTopRef} className="scroll-mt-24" />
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

          {/* Working Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, Urdu, Roman, year..."
              aria-label="Search Manqabat lyrics"
              className="w-full pl-9 pr-9 py-2.5 bg-transparent border-b border-[var(--hairline)] focus:border-[var(--crimson)] text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Occasion Pills + Count */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {OCCASIONS.map((occ) => (
              <button
                key={occ}
                type="button"
                onClick={() => setSelectedOccasion(occ)}
                className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] border transition-colors ${
                  selectedOccasion === occ
                    ? "border-[var(--gold)] text-[var(--gold)] bg-[var(--gold)]/10 font-semibold"
                    : "border-[var(--hairline)] text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {occ}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono text-[var(--muted)]">
            {filtered.length === 0
              ? "0 RESULTS"
              : `SHOWING ${startIndex + 1}–${Math.min(
                  startIndex + ITEMS_PER_PAGE,
                  filtered.length
                )} OF ${filtered.length}`}
          </span>
        </div>
      </section>

      {/* Borderless Editorial Manqabat Index */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-8 sm:py-14">
        {paginatedItems.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <p className="text-base text-[var(--muted)]">
              No manqabat found for &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedYear("All");
                setSelectedOccasion("All");
                setQuery("");
              }}
              className="px-5 py-2.5 border border-[var(--hairline)] hover:border-[var(--ink)] text-xs uppercase tracking-[0.2em]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[var(--hairline)]">
            {paginatedItems.map((item, idx) => (
              <Reveal key={item.slug} delayMs={idx * 25}>
                <Link
                  href={`/manqabat/${item.slug}`}
                  className="group py-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  {/* Visual Preview Frame + Lyric Sheet Preview */}
                  <div className="lg:col-span-4 relative aspect-[16/10] overflow-hidden bg-[var(--surface)]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/65 backdrop-blur-sm text-[10px] font-mono uppercase tracking-widest text-[#D1A954]">
                      {item.year}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#F5EFE6]/90">
                      <span>{item.occasion}</span>
                      <span className="inline-flex items-center gap-1">
                        <ImageIcon className="w-3 h-3 text-[#D1A954]" />
                        Lyric Image
                      </span>
                    </div>
                  </div>

                  {/* Lyrics Preview in Noto Nastaliq Urdu */}
                  <div className="lg:col-span-6 space-y-2.5">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)] block">
                      {item.styleNote}
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink)] group-hover:text-[var(--crimson)] transition-colors">
                      {item.title}
                    </h2>
                    <p
                      dir="rtl"
                      className="font-urdu text-xl sm:text-2xl text-[var(--gold)] leading-[2.25]"
                    >
                      {item.refrainUrdu}
                    </p>
                    <p className="font-editorial italic text-lg text-[var(--muted)]">
                      {item.refrainRoman}
                    </p>
                  </div>

                  {/* Open CTA */}
                  <div className="lg:col-span-2 flex lg:justify-end">
                    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[var(--crimson)]">
                      <span>Lyrics & Image</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}

        {/* Proper Working Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Manqabat pagination"
            className="mt-14 pt-10 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-4"
          >
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage <= 1}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--hairline)] text-xs uppercase tracking-[0.18em] disabled:opacity-35 hover:border-[var(--ink)] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => goToPage(pageNum)}
                  aria-current={pageNum === safePage ? "page" : undefined}
                  className={`w-10 h-10 text-xs font-mono border transition-colors ${
                    pageNum === safePage
                      ? "bg-[var(--crimson)] border-[var(--crimson)] text-white font-semibold"
                      : "border-[var(--hairline)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--ink)]"
                  }`}
                >
                  {pageNum}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage >= totalPages}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--hairline)] text-xs uppercase tracking-[0.18em] disabled:opacity-35 hover:border-[var(--ink)] transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </nav>
        )}
      </section>

      <CinemaFooter />
    </main>
  );
}
