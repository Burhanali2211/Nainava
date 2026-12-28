"use client";

import { photo } from "@/lib/photo";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Subtitles,
  MapPin,
  Clock,
  BookOpen,
} from "lucide-react";
import { ALL_CHRONICLES, ChronicleItem } from "@/lib/karbala-data";

interface WatchScreenProps {
  item: ChronicleItem;
}

export default function WatchScreen({ item }: WatchScreenProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    setIsPlaying(true);
  }, [item.id]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return prev + 0.5;
      });
    }, 150);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const lineIndex = Math.min(
    item.narrationLines.length - 1,
    Math.floor((progress / 100) * item.narrationLines.length)
  );
  const currentSubtitle = item.narrationLines[lineIndex] || item.synopsis;

  const upNext = ALL_CHRONICLES.filter((c) => c.id !== item.id).slice(0, 6);

  return (
    <div className="min-h-screen bg-[#070504] text-[#F5EFE6]">
      {/* Cinema Viewport */}
      <section className="relative w-full h-[82vh] sm:h-[88vh] overflow-hidden bg-black flex flex-col justify-between">
        {/* Background Cinema Still with Smooth Slow Zoom */}
        <img
          {...photo(item.image)}
          alt={item.title}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[12000ms] ease-linear select-none ${
            isPlaying ? "scale-110" : "scale-100"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/20 to-black/95" />

        {/* Top Bar */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pt-7 flex items-center justify-between gap-4">
          <Link
            href="/chronicles"
            className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#F5EFE6]/85 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Chronicles</span>
          </Link>

          <Link
            href="/"
            className="font-display text-lg tracking-[0.28em] text-[#F5EFE6]/90 hover:text-white"
          >
            NAINAVA
          </Link>
        </div>

        {/* Center-Bottom Title, Live Narration Subtitle & Player Controls */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-8 sm:pb-12">
          {/* Live Narration Subtitles */}
          {showSubtitles && (
            <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
              <p className="inline-block bg-black/55 backdrop-blur-sm px-5 py-3 font-editorial italic text-xl sm:text-3xl text-[#F5EFE6] leading-snug">
                &ldquo;{currentSubtitle}&rdquo;
              </p>
            </div>
          )}

          {/* Title & Metadata */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#D1A954] block mb-1">
                {item.category} · {item.era}
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#F5EFE6]">
                {item.title}
              </h1>
            </div>
            <span className="font-arabic text-2xl text-[#D1A954]">
              {item.arabicTitle}
            </span>
          </div>

          {/* Interactive Scrubber */}
          <div className="w-full mb-4">
            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={progress}
              aria-label="Chapter playback progress"
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full accent-[#C91F1F] h-1 bg-white/25 cursor-pointer"
            />
          </div>

          {/* Transport Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C91F1F] hover:opacity-90 text-white text-xs font-semibold uppercase tracking-[0.18em] rounded-sm transition-opacity"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{isPlaying ? "Pause" : "Play"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setProgress(0);
                  setIsPlaying(true);
                }}
                aria-label="Restart chapter"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-[#F5EFE6] text-xs uppercase tracking-[0.16em] rounded-sm transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Restart</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSubtitles(!showSubtitles)}
                aria-pressed={showSubtitles}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.16em] rounded-sm border transition-colors ${
                  showSubtitles
                    ? "border-[#D1A954] text-[#D1A954] bg-[#D1A954]/10"
                    : "border-white/20 text-white/70 hover:text-white"
                }`}
              >
                <Subtitles className="w-4 h-4" />
                <span className="hidden sm:inline">Narration</span>
              </button>
            </div>

            <div className="flex items-center gap-5 text-xs uppercase tracking-[0.18em] text-[#F5EFE6]/65">
              <span>{item.duration}</span>
              <span>4K HDR</span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Screening Notes */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#F5EFE6]">
              {item.subtitle}
            </p>
            <p className="text-sm sm:text-base text-[#A69B8E] leading-relaxed">
              {item.synopsis}
            </p>
            <div className="pt-4 border-t border-white/10">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#D1A954] mb-2">
                <BookOpen className="w-3.5 h-3.5" />
                Archival Source Note
              </span>
              <p className="text-sm text-[#A69B8E] leading-relaxed">
                {item.historicalNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5 lg:border-l lg:border-white/10 lg:pl-8 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#D1A954] mt-1 shrink-0" />
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#A69B8E] block">
                  Location
                </span>
                <span>{item.location}</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#D1A954] mt-1 shrink-0" />
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#A69B8E] block">
                  Era & Runtime
                </span>
                <span>
                  {item.era} · {item.duration}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Up Next Cinema Rail */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16">
        <span className="text-[11px] uppercase tracking-[0.26em] text-[#D1A954] block mb-2">
          CONTINUE SCREENING
        </span>
        <h2 className="font-display text-2xl sm:text-4xl text-[#F5EFE6] mb-8">
          UP NEXT IN NAINAVA
        </h2>

        <div className="flex gap-6 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory pb-4">
          {upNext.map((nextItem) => (
            <Link
              key={nextItem.id}
              href={`/watch/${nextItem.id}`}
              className="group flex-none w-[78vw] sm:w-[360px] snap-start"
            >
              <div className="relative aspect-video overflow-hidden bg-[#14100E]">
                <img
                  {...photo(nextItem.image)}
                  alt={nextItem.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.2em] text-[#D1A954]">
                  {nextItem.category} · {nextItem.duration}
                </span>
              </div>
              <h3 className="font-display text-lg text-[#F5EFE6] group-hover:text-[#C91F1F] transition-colors mt-3">
                {nextItem.title}
              </h3>
              <p className="text-xs text-[#A69B8E] mt-1">{nextItem.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
