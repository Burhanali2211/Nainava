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
    <section className="relative min-h-[100svh] sm:min-h-screen w-full flex items-end overflow-hidden">
      {/* Full-bleed Cinema Artwork */}
      <div className="absolute inset-0 z-0">
        <img
          {...photo(HERO_FEATURE.image)}
          alt="Golden dome and desert plains of Nainava, Karbala at dusk"
          className="w-full h-full object-cover object-center animate-ambient-drift select-none"
        />
        {/* Left & Bottom Cinema Scrims for perfect legibility in dark and light mode */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807] via-[#0A0807]/55 to-transparent sm:hidden" />
        <div className="absolute inset-0 max-sm:hidden bg-gradient-to-r from-[#0A0807]/85 via-[#0A0807]/45 to-transparent" />
        <div className="hero-fade hero-fade-home absolute inset-x-0 bottom-0 pointer-events-none" />
      </div>

      {/* Monumental Foreground Typography */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-12 sm:pb-24 pt-28 sm:pt-36 max-sm:text-center">
        <div className="max-w-3xl">
          {/* Netflix-style Series Tag */}
          <div className="flex items-center gap-3 mb-4 sm:mb-5 max-sm:justify-center">
            <span className="max-sm:hidden inline-flex items-center justify-center w-6 h-6 bg-[var(--crimson)] text-white font-display font-bold text-sm">
              N
            </span>
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#F5EFE6]/90">
              {HERO_FEATURE.category}
            </span>
          </div>

          {/* Classical Arabic Subtitle */}
          <p className="font-arabic text-xl sm:text-3xl text-[#D1A954] mb-2 tracking-wide">
            {HERO_FEATURE.arabicTitle}
          </p>

          {/* Monumental Display Headline */}
          <h1 className="animate-hero-rise font-display text-[13.5vw] sm:text-8xl lg:text-[8.5rem] font-semibold text-[#F5EFE6] tracking-[0.06em] leading-[0.92]">
            {HERO_FEATURE.title}
          </h1>

          <p className="animate-hero-rise-delay-1 font-editorial italic text-xl sm:text-4xl text-[#F5EFE6]/90 mt-3">
            {HERO_FEATURE.subtitle}
          </p>

          {/* Metadata Line */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-4 sm:mt-6 max-sm:justify-center max-sm:gap-x-2.5 text-[10px] sm:text-sm tracking-[0.14em] uppercase text-[#F5EFE6]/75">
            <span className="text-[#D1A954] font-semibold">{HERO_FEATURE.era}</span>
            <span>·</span>
            <span>{HERO_FEATURE.duration}</span>
            <span className="max-sm:hidden">·</span>
            <span className="max-sm:hidden">{HERO_FEATURE.location}</span>
          </div>

          {/* Synopsis */}
          <p className="animate-hero-rise-delay-2 mt-4 sm:mt-5 text-sm sm:text-base text-[#F5EFE6]/85 leading-relaxed max-w-xl max-sm:mx-auto font-normal">
            On the burning sand of Karbala, Imam Hussain (AS), his family and a few loyal friends faced
            thirst and an army, yet would not bow to a tyrant. Come, remember them.
          </p>

          {/* Netflix-style Actions */}
          <div className="animate-hero-rise-delay-2 mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/recitation"
              className="inline-flex items-center justify-center gap-2 sm:gap-2.5 px-2 sm:px-7 py-3.5 whitespace-nowrap bg-[#F5EFE6] hover:bg-white text-[#0A0807] font-semibold text-sm tracking-wide rounded-sm transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span><span className="max-sm:hidden">View </span>Recitations</span>
            </Link>

            <button
              type="button"
              onClick={() => onSelect(HERO_FEATURE)}
              className="inline-flex items-center justify-center gap-2 sm:gap-2.5 px-2 sm:px-7 py-3.5 whitespace-nowrap bg-white/15 hover:bg-white/25 backdrop-blur-md text-[#F5EFE6] border border-white/20 font-medium text-sm tracking-wide rounded-sm transition-colors"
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
