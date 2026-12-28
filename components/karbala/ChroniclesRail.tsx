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
    <section id="chronicles" className="py-20 sm:py-28 border-b border-[var(--hairline)]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 mb-10 flex items-end justify-between gap-6">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--gold)] block mb-2">
            WIDESCREEN DOCUMENTARIES
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[0.04em] text-[var(--ink)]">
            CHRONICLES OF KARBALA
          </h2>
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
        className="flex gap-6 sm:gap-8 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory px-5 sm:px-10"
      >
        {FEATURED_CHRONICLES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item)}
            className="group flex-none w-[84vw] sm:w-[460px] lg:w-[540px] snap-start text-left focus:outline-none"
          >
            <div className="relative w-full aspect-video overflow-hidden bg-[var(--surface)]">
              <img
                {...photo(item.image, "(min-width: 640px) 520px, 100vw")}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Subtle Bottom-Left Category & Play */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F5EFE6]/90">
                  {item.category} · {item.duration}
                </span>
                <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:bg-[var(--crimson)] group-hover:border-[var(--crimson)] transition-colors">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
              </div>
            </div>

            {/* Clean Typographic Caption Directly on Canvas */}
            <div className="pt-4 flex items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-medium text-[var(--ink)] group-hover:text-[var(--crimson)] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
                  {item.subtitle}
                </p>
              </div>
              <span className="font-arabic text-lg text-[var(--gold)] shrink-0">
                {item.arabicTitle}
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
