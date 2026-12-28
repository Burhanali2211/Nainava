"use client";

import { photo } from "@/lib/photo";
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { FEATURED_CHRONICLES, ChronicleItem } from "@/lib/karbala-data";

interface ChroniclesRailProps {
  onSelect: (item: ChronicleItem) => void;
}

export default function ChroniclesRail({ onSelect }: ChroniclesRailProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (dir: "left" | "right") => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir === "left" ? -520 : 520, behavior: "smooth" });
  };

  return (
    <section id="chronicles" className="py-14 sm:py-28 border-b border-[var(--hairline)]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 mb-7 sm:mb-10 flex items-end justify-between gap-6">
        <div data-m="left">
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--gold)] block mb-2">
            STORIES THAT STAY WITH YOU
          </span>
          <h2 className="font-display text-[1.6rem] sm:text-5xl font-medium tracking-[0.04em] text-[var(--ink)]">
            CHRONICLES OF KARBALA
          </h2>
          <p className="mt-3 font-editorial italic text-lg sm:text-2xl leading-snug text-[var(--muted)]">
            The river, the sand and the golden domes still remember them.
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollRail("left")}
            aria-label="Scroll chronicles left"
            className="w-11 h-11 rounded-full border border-[var(--hairline)] flex items-center justify-center text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail("right")}
            aria-label="Scroll chronicles right"
            className="w-11 h-11 rounded-full border border-[var(--hairline)] flex items-center justify-center text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Widescreen 16:9 Cinema Frames — No Boxy Cards */}
      <div
        ref={railRef}
        className="flex gap-6 sm:gap-8 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory px-5 sm:px-10 max-sm:flex-col max-sm:overflow-visible max-sm:gap-5"
      >
        {/* On phones the first story is large and the rest are compact rows */}
        {FEATURED_CHRONICLES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item)}
            data-m={i === 0 ? "zoom" : i % 2 ? "right" : "left"}
            className={`group flex-none w-full sm:w-[460px] lg:w-[540px] snap-start text-left focus:outline-none max-sm:active:scale-[0.98] ${
              i > 0 ? "max-sm:grid max-sm:grid-cols-[6.5rem_1fr] max-sm:items-center max-sm:gap-4" : ""
            }`}
          >
            <div className={`n-media relative w-full aspect-video overflow-hidden bg-[var(--surface)] ${i > 0 ? "max-sm:aspect-square" : ""}`}>
              <img
                {...photo(item.image, "(min-width: 640px) 520px, 100vw")}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Subtle Bottom-Left Category & Play */}
              <div className={`absolute bottom-4 left-4 right-4 flex items-center justify-between ${i > 0 ? "max-sm:hidden" : ""}`}>
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F5EFE6]/90">
                  {item.category} · {item.duration}
                </span>
                <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:bg-[var(--crimson)] group-hover:border-[var(--crimson)] transition-colors">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
              </div>
            </div>

            {/* Clean Typographic Caption Directly on Canvas */}
            <div className={`pt-4 flex items-baseline justify-between gap-4 ${i > 0 ? "max-sm:pt-0" : ""}`}>
              <div>
                <h3 className="font-display text-base sm:text-2xl font-medium text-[var(--ink)] group-hover:text-[var(--crimson)] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
                  {item.subtitle}
                </p>
              </div>
              <span className={`font-arabic text-base sm:text-lg text-[var(--gold)] shrink-0 ${i > 0 ? "max-sm:hidden" : ""}`}>
                {item.arabicTitle}
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
