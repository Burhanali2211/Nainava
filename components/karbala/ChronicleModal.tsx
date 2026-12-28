"use client";

import { photo } from "@/lib/photo";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, Play, Pause, MapPin, Clock, BookOpen, ArrowUpRight } from "lucide-react";
import { ChronicleItem } from "@/lib/karbala-data";

interface ChronicleModalProps {
  item: ChronicleItem | null;
  onClose: () => void;
}

export default function ChronicleModal({ item, onClose }: ChronicleModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (item) {
      setIsPlaying(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [item]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="w-[94vw] max-w-4xl p-0 bg-[var(--canvas)] text-[var(--ink)] border border-[var(--hairline)] overflow-hidden shadow-2xl"
    >
      {item && (
        <div className="relative">
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/65 hover:bg-black text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Full-Bleed Cinema Frame */}
          <div className="relative w-full aspect-video bg-black overflow-hidden">
            <img
              {...photo(item.image)}
              alt={item.title}
              className={`w-full h-full object-cover transition-transform duration-[4000ms] ${
                isPlaying ? "scale-110" : "scale-100"
              }`}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, var(--canvas) 0%, rgba(10,8,7,0.35) 55%, rgba(10,8,7,0.2) 100%)",
              }}
            />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D1A954] block mb-2">
                {item.category} · {item.era}
              </span>
              <h3 className="font-display text-3xl sm:text-5xl font-medium text-[#F5EFE6]">
                {item.title}
              </h3>
              <p className="font-arabic text-xl sm:text-2xl text-[#D1A954] mt-1">
                {item.arabicTitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/watch/${item.id}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[var(--crimson)] hover:opacity-90 text-white text-xs font-semibold uppercase tracking-[0.18em] rounded-sm transition-opacity"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Open Screening Room</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white/15 hover:bg-white/25 backdrop-blur-md text-[#F5EFE6] border border-white/20 text-xs font-medium uppercase tracking-[0.16em] rounded-sm transition-colors"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? "Pause Preview" : "Preview Still"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Documentary Details */}
          <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-8 space-y-4">
              <p className="font-editorial italic text-xl sm:text-2xl text-[var(--ink)]">
                {item.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                {item.synopsis}
              </p>
              <div className="pt-4 border-t border-[var(--hairline)]">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--gold)] mb-2">
                  <BookOpen className="w-3.5 h-3.5" />
                  Historical Chronicle Note
                </span>
                <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                  {item.historicalNote}
                </p>
              </div>
            </div>

            <div className="md:col-span-4 space-y-4 text-xs border-t md:border-t-0 md:border-l border-[var(--hairline)] pt-5 md:pt-0 md:pl-6">
              <div className="flex items-start gap-2.5 text-[var(--muted)]">
                <MapPin className="w-4 h-4 text-[var(--gold)] shrink-0 mt-0.5" />
                <div>
                  <span className="uppercase tracking-[0.18em] block text-[10px] mb-0.5">
                    Location
                  </span>
                  <span className="text-[var(--ink)] text-sm">{item.location}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-[var(--muted)]">
                <Clock className="w-4 h-4 text-[var(--gold)] shrink-0 mt-0.5" />
                <div>
                  <span className="uppercase tracking-[0.18em] block text-[10px] mb-0.5">
                    Runtime & Era
                  </span>
                  <span className="text-[var(--ink)] text-sm">
                    {item.duration} · {item.era}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
