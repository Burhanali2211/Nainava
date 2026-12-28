"use client";

import { photo } from "@/lib/photo";
import Link from "next/link";
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { MUHARRAM_SEQUENCE } from "@/lib/karbala-data";

export default function MuharramRail() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: "left" | "right") => {
    if (!railRef.current) return;
    const delta = direction === "left" ? -480 : 480;
    railRef.current.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section id="muharram" className="pt-14 sm:pt-28 pb-12 sm:pb-20">
      {/* Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 mb-7 sm:mb-10 flex items-end justify-between gap-6">
        <div data-m="left">
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--crimson)] block mb-2">
            THE SIX STATIONS · 60–61 AH
          </span>
          <h2 className="font-display text-[1.6rem] sm:text-5xl font-medium tracking-[0.04em] text-[var(--ink)]">
            THE ROAD TO NAINAVA
          </h2>
          <p className="mt-3 font-editorial italic text-lg sm:text-2xl leading-snug text-[var(--muted)]">
            He left his home so that truth would not die. Walk each step with him.
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            aria-label="Scroll left"
            className="w-11 h-11 rounded-full border border-[var(--hairline)] flex items-center justify-center text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            aria-label="Scroll right"
            className="w-11 h-11 rounded-full border border-[var(--hairline)] flex items-center justify-center text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Numbered Cinema Rail */}
      <div
        ref={railRef}
        className="flex gap-8 sm:gap-12 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory px-5 sm:px-10 pb-14 max-sm:grid max-sm:grid-cols-2 max-sm:gap-3 max-sm:overflow-visible max-sm:pb-10"
      >
        {MUHARRAM_SEQUENCE.map((item, i) => (
          <Link
            key={item.id}
            href={`/watch/${item.id}`}
            data-m={i % 2 ? "right" : "left"}
            className="group relative flex-none snap-start flex items-end text-left focus:outline-none max-sm:even:top-5 max-sm:active:scale-[0.97]"
          >
            {/* Giant Netflix-style Outline Numeral */}
            <span
              aria-hidden="true"
              className="cinema-numeral font-display font-bold text-[8.5rem] sm:text-[11rem] select-none -mr-6 sm:-mr-8 z-0 transition-transform duration-300 group-hover:-translate-x-2 max-sm:absolute max-sm:top-2.5 max-sm:left-2.5 max-sm:z-20 max-sm:mr-0 max-sm:text-5xl max-sm:[-webkit-text-stroke-color:rgba(245,239,230,0.9)]"
            >
              {item.number}
            </span>

            {/* Borderless Vertical Cinema Poster */}
            <div className="n-media relative z-10 w-full sm:w-[250px] aspect-[3/4] sm:aspect-[2/3] overflow-hidden bg-[var(--surface)]">
              <img
                {...photo(item.image, "600px")}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

              {/* Hover Play Indicator */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/55 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </div>

              {/* Minimal Poster Caption */}
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#D1A954] block mb-1">
                  {item.era}
                </span>
                <h3 className="font-display text-[13px] sm:text-xl font-medium text-[#F5EFE6] leading-tight">
                  {item.title}
                </h3>
                <p className="max-sm:hidden mt-1.5 text-xs leading-relaxed text-[#F5EFE6]/80">
                  {item.subtitle}
                </p>
                <p className="font-arabic text-xs sm:text-sm text-[#F5EFE6]/70 mt-1">
                  {item.arabicTitle}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
