"use client";

import { photo } from "@/lib/photo";
import React from "react";
import { Play } from "lucide-react";
import { FEATURED_CHRONICLES, ChronicleItem } from "@/lib/karbala-data";

interface FullBleedSpotlightProps {
  onSelect: (item: ChronicleItem) => void;
}

export default function FullBleedSpotlight({ onSelect }: FullBleedSpotlightProps) {
  const euphratesFeature = FEATURED_CHRONICLES[0];

  return (
    <section
      id="euphrates"
      className="relative w-full min-h-[78vh] sm:min-h-[86vh] flex items-center overflow-hidden my-8"
    >
      {/* Edge-to-edge Euphrates Dusk Artwork */}
      <div className="absolute inset-0 z-0">
        <img
          {...photo(euphratesFeature.image)}
          alt="The Euphrates River at twilight near Nainava"
          className="w-full h-full object-cover object-center select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0807]/90 via-[#0A0807]/55 to-[#0A0807]/20" />
        <div
          className="absolute inset-x-0 top-0 h-28 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, var(--canvas) 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
          style={{
            background: "linear-gradient(to top, var(--canvas) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 py-24">
        <div className="max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D1A954] block mb-3">
            SEVENTH OF MUHARRAM · FEATURE ESSAY
          </span>

          <p className="font-arabic text-3xl sm:text-4xl text-[#D1A954]/90 mb-2">
            نَهْرُ الْفُرَات
          </p>

          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[0.04em] text-[#F5EFE6] leading-[1.02]">
            THE SILENCE OF AL-FURAT
          </h2>

          <p className="font-editorial italic text-xl sm:text-3xl text-[#F5EFE6]/85 mt-5 leading-snug">
            &ldquo;He reached the river with the waterskin in hand, yet would not drink while the camp waited in the heat.&rdquo;
          </p>

          <p className="mt-5 text-sm sm:text-base text-[#F5EFE6]/75 leading-relaxed max-w-lg">
            {euphratesFeature.synopsis}
          </p>

          <div className="mt-8 flex items-center gap-6">
            <button
              type="button"
              onClick={() => onSelect(euphratesFeature)}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[var(--crimson)] hover:opacity-90 text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] rounded-sm transition-opacity"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Watch Essay · {euphratesFeature.duration}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
