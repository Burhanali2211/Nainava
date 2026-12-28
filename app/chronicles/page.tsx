"use client";

import { photo } from "@/lib/photo";
import React, { useState } from "react";
import Link from "next/link";
import { Play, ArrowUpRight } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import { ALL_CHRONICLES, ChronicleItem } from "@/lib/karbala-data";

const FILTERS = ["All", "Muharram Chapters", "Documentaries"];

export default function ChroniclesPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered: ChronicleItem[] = ALL_CHRONICLES.filter((item) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Muharram Chapters") return Boolean(item.number);
    return !item.number;
  });

  const featured = filtered[0] || ALL_CHRONICLES[0];

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />

      {/* Full-Bleed Featured Screening Banner */}
      <section className="relative min-h-[75vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            {...photo(featured.image)}
            alt={featured.title}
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
            NAINAVA CINEMA CATALOG · {ALL_CHRONICLES.length} TITLES
          </span>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[6.5rem] font-semibold text-[#F5EFE6] tracking-[0.04em] leading-[0.95]">
            CHRONICLES
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#F5EFE6]/80 max-w-xl leading-relaxed">
            Watch every chapter, visual story, and history feature about Nainava in one clean place.
          </p>
        </div>
      </section>

      {/* Minimalist Filter Bar */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-4 pb-10 border-b border-[var(--hairline)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`text-xs uppercase tracking-[0.22em] pb-2 border-b-2 transition-colors ${
                  isSelected
                    ? "border-[var(--crimson)] text-[var(--ink)] font-semibold"
                    : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-mono text-[var(--muted)]">
          {filtered.length} ARCHIVAL WORKS
        </span>
      </section>

      {/* Edge-to-Edge Widescreen Editorial Grid (Zero Card Boxes) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {filtered.map((item) => (
            <Link
              key={item.id}
              href={`/watch/${item.id}`}
              className="group block focus:outline-none"
            >
              <div className="relative w-full aspect-video overflow-hidden bg-[var(--surface)]">
                <img
                  {...photo(item.image)}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D1A954]">
                    {item.category} · {item.duration}
                  </span>
                  <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:bg-[var(--crimson)] group-hover:border-[var(--crimson)] transition-colors">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </span>
                </div>
              </div>

              <div className="pt-5 flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink)] group-hover:text-[var(--crimson)] transition-colors flex items-center gap-2">
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h2>
                  <p className="font-editorial italic text-lg text-[var(--muted)] mt-1">
                    {item.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--muted)]/85 mt-2 line-clamp-2 max-w-lg">
                    {item.synopsis}
                  </p>
                </div>
                <span className="font-arabic text-lg text-[var(--gold)] shrink-0">
                  {item.arabicTitle}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CinemaFooter />
    </main>
  );
}
