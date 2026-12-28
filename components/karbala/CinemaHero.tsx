"use client";

import { photo } from "@/lib/photo";
import React from "react";
import Link from "next/link";
import { BookOpen, Play } from "lucide-react";
import { HERO_FEATURE, ChronicleItem } from "@/lib/karbala-data";

interface CinemaHeroProps {
  onSelect: (item: ChronicleItem) => void;
}

export default function CinemaHero({ onSelect }: CinemaHeroProps) {
  return (
    <section className="relative min-h-[94vh] sm:min-h-screen w-full flex items-end overflow-hidden">
      {/* Full-bleed Cinema Artwork */}
      <div className="absolute inset-0 z-0">
        <img
          {...photo(HERO_FEATURE.image)}
          alt="Golden dome and desert plains of Nainava, Karbala at dusk"
          className="w-full h-full object-cover object-center animate-ambient-drift select-none"
        />
        {/* Left & Bottom Cinema Scrims for perfect legibility in dark and light mode */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0807]/85 via-[#0A0807]/45 to-transparent" />
        <div
          className="absolute inset-x-0 bottom-0 h-56 sm:h-72 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, var(--canvas) 0%, var(--scrim-mid) 45%, transparent 100%)",
          }}
        />
      </div>

      {/* Monumental Foreground Typography */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-16 sm:pb-24 pt-36">
        <div className="max-w-3xl">
          {/* Netflix-style Series Tag */}
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-flex items-center justify-center w-6 h-6 bg-[var(--crimson)] text-white font-display font-bold text-sm">
              N
            </span>
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#F5EFE6]/90">
              {HERO_FEATURE.category}
            </span>
          </div>

          {/* Classical Arabic Subtitle */}
          <p className="font-arabic text-2xl sm:text-3xl text-[#D1A954] mb-2 tracking-wide">
            {HERO_FEATURE.arabicTitle}
          </p>

          {/* Monumental Display Headline */}
          <h1 className="animate-hero-rise font-display text-6xl sm:text-8xl lg:text-[8.5rem] font-semibold text-[#F5EFE6] tracking-[0.06em] leading-[0.92]">
            {HERO_FEATURE.title}
          </h1>

          <p className="animate-hero-rise-delay-1 font-editorial italic text-2xl sm:text-4xl text-[#F5EFE6]/90 mt-3">
            {HERO_FEATURE.subtitle}
          </p>

          {/* Metadata Line */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-6 text-xs sm:text-sm tracking-[0.14em] uppercase text-[#F5EFE6]/75">
            <span className="text-[#D1A954] font-semibold">{HERO_FEATURE.era}</span>
            <span>·</span>
            <span>{HERO_FEATURE.duration}</span>
            <span>·</span>
            <span>{HERO_FEATURE.location}</span>
          </div>

          {/* Synopsis */}
          <p className="mt-5 text-sm sm:text-base text-[#F5EFE6]/85 leading-relaxed max-w-xl font-normal">
            {HERO_FEATURE.synopsis}
          </p>

          {/* Netflix-style Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/recitation"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F5EFE6] hover:bg-white text-[#0A0807] font-semibold text-sm tracking-wide rounded-sm transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>View Recitations</span>
            </Link>

            <button
              type="button"
              onClick={() => onSelect(HERO_FEATURE)}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white/15 hover:bg-white/25 backdrop-blur-md text-[#F5EFE6] border border-white/20 font-medium text-sm tracking-wide rounded-sm transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Play Chapter I</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
