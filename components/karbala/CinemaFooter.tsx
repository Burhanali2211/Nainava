import { photo } from "@/lib/photo";
import React from "react";
import Link from "next/link";

export default function CinemaFooter() {
  return (
    <footer className="w-full">
      {/* Full-Bleed Desert Dawn Finale */}
      <div className="cine-frame relative w-full mb-0 [html:not(.dark)_&]:mb-8 min-h-[60svh] sm:min-h-[60vh] flex items-end overflow-hidden">
        <img
          {...photo("/images/karbala/desert-dawn.jpg")}
          alt="Desert plains of Nainava at first light of dawn"
          className="finale-image absolute inset-0 w-full h-full object-cover object-center select-none"
        />
        <div
          className="cine-fade finale-fade absolute inset-x-0 top-0 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807]/90 via-[#0A0807]/35 to-transparent" />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 py-12 sm:py-24 max-sm:text-center">
          <h2 data-m="zoom" lang="ar" className="font-arabic text-balance text-2xl sm:text-3xl text-[#E2BC68] leading-[1.8] sm:leading-[1.8] max-w-3xl [text-shadow:0_2px_14px_rgba(10,8,7,0.85)]">
            إِنَّ الْحُسَيْنَ مِصْبَاحُ الْهُدَىٰ وَسَفِينَةُ النَّجَاةِ
          </h2>
          <p data-m="up" className="mt-4 max-w-2xl max-sm:mx-auto font-editorial italic text-lg sm:text-2xl leading-snug text-[#F5EFE6]/85">
            &ldquo;Indeed, Hussain is the lamp of guidance and the ark of salvation.&rdquo;
          </p>
          <p data-m="up" className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#F5EFE6]/60">
            The Prophet Muhammad ﵌
          </p>
        </div>
      </div>

      {/* Minimal Netflix-Style Footer Links */}
      <div className="bg-[var(--canvas)] border-t border-[var(--hairline)] py-10 sm:py-14 px-5 sm:px-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs text-[var(--muted)]">
            <div className="space-y-3">
              <span className="uppercase tracking-[0.2em] text-[var(--ink)] font-semibold block">
                Chapters
              </span>
              <Link href="/muharram" className="block hover:text-[var(--ink)] transition-colors">
                The Six Stations
              </Link>
              <Link href="/watch/chapter-1" className="block hover:text-[var(--ink)] transition-colors">
                Departure from Medina
              </Link>
              <Link href="/watch/chapter-3" className="block hover:text-[var(--ink)] transition-colors">
                Arrival at Nainava
              </Link>
              <Link href="/watch/chapter-6" className="block hover:text-[var(--ink)] transition-colors">
                The Day of Karbala
              </Link>
            </div>

            <div className="space-y-3">
              <span className="uppercase tracking-[0.2em] text-[var(--ink)] font-semibold block">
                Features
              </span>
              <Link href="/al-furat" className="block hover:text-[var(--ink)] transition-colors">
                The Silence of Al-Furat
              </Link>
              <Link href="/chronicles" className="block hover:text-[var(--ink)] transition-colors">
                All Chronicles
              </Link>
              <Link href="/watch/architecture-remembrance" className="block hover:text-[var(--ink)] transition-colors">
                Sanctuaries of Gold & Stone
              </Link>
              <Link href="/watch/lanterns-tenth-night" className="block hover:text-[var(--ink)] transition-colors">
                Lanterns of the Tenth Night
              </Link>
            </div>

            <div className="space-y-3">
              <span className="uppercase tracking-[0.2em] text-[var(--ink)] font-semibold block">
                Archive & Poetry
              </span>
              <Link href="/recitation/noha" className="block hover:text-[var(--ink)] transition-colors">
                Noha
              </Link>
              <Link href="/recitation/manqabat" className="block hover:text-[var(--ink)] transition-colors">
                Manqabat
              </Link>
              <Link href="/reciter/mir-gulshan" className="block hover:text-[var(--ink)] transition-colors">
                Reciter: Mir Gulshan
              </Link>
              <Link href="/duas" className="block hover:text-[var(--ink)] transition-colors">
                Duas
              </Link>
              <Link href="/ziyarat" className="block hover:text-[var(--ink)] transition-colors">
                Ziyarat
              </Link>
              <Link href="/library" className="block hover:text-[var(--ink)] transition-colors">
                Library
              </Link>
              <Link href="/blog" className="block hover:text-[var(--ink)] transition-colors">
                The Nainava Journal
              </Link>
              <Link href="/voices" className="block hover:text-[var(--ink)] transition-colors">
                Voices of Nainava
              </Link>
              <Link href="/about" className="block hover:text-[var(--ink)] transition-colors">
                About NAINAVA
              </Link>
              <Link href="/contact" className="block hover:text-[var(--ink)] transition-colors">
                Contact
              </Link>
            </div>

            <div className="space-y-3 max-sm:col-span-2 max-sm:border-t max-sm:border-[var(--hairline)] max-sm:pt-6">
              <span className="uppercase tracking-[0.2em] text-[var(--ink)] font-semibold block">
                Nainava
              </span>
              <p className="leading-relaxed">
                A calm digital space sharing the history, shrines, and poetry of Karbala in plain words.
              </p>
              <a
                href="https://itx-ali.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block pt-1 text-[var(--gold)] hover:text-[var(--ink)] transition-colors"
              >
                Developer · Burhan Ali (itx-ali.netlify.app)
              </a>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[var(--hairline)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
            <span>NAINAVA · نينوى</span>
            <span>
              Developed by{" "}
              <a
                href="https://itx-ali.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink)] hover:text-[var(--crimson)] underline underline-offset-4 transition-colors"
              >
                Burhan Ali
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
