import React from "react";

export default function CinemaFooter() {
  return (
    <footer className="w-full">
      {/* Full-Bleed Desert Dawn Finale */}
      <div className="relative w-full min-h-[60vh] flex items-end overflow-hidden">
        <img
          src="/images/karbala/desert-dawn.jpg"
          alt="Desert plains of Nainava at first light of dawn"
          className="absolute inset-0 w-full h-full object-cover object-center select-none"
        />
        <div
          className="absolute inset-x-0 top-0 h-32 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, var(--canvas) 0%, transparent 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807]/90 via-[#0A0807]/35 to-transparent" />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 py-16 sm:py-24">
          <p className="font-arabic text-2xl sm:text-3xl text-[#D1A954] mb-3">
            السَّلَامُ عَلَى الْحُسَيْن
          </p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[0.05em] text-[#F5EFE6] leading-[1.05] max-w-4xl">
            THE LIGHT OF NAINAVA ENDURES.
          </h2>
        </div>
      </div>

      {/* Minimal Netflix-Style Footer Links */}
      <div className="bg-[var(--canvas)] border-t border-[var(--hairline)] py-14 px-5 sm:px-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs text-[var(--muted)]">
            <div className="space-y-3">
              <span className="uppercase tracking-[0.2em] text-[var(--ink)] font-semibold block">
                Chapters
              </span>
              <a href="#muharram" className="block hover:text-[var(--ink)] transition-colors">
                Departure from Medina
              </a>
              <a href="#muharram" className="block hover:text-[var(--ink)] transition-colors">
                Arrival at Nainava
              </a>
              <a href="#muharram" className="block hover:text-[var(--ink)] transition-colors">
                The Day of Karbala
              </a>
            </div>

            <div className="space-y-3">
              <span className="uppercase tracking-[0.2em] text-[var(--ink)] font-semibold block">
                Documentaries
              </span>
              <a href="#euphrates" className="block hover:text-[var(--ink)] transition-colors">
                Echoes of Al-Furat
              </a>
              <a href="#chronicles" className="block hover:text-[var(--ink)] transition-colors">
                Sanctuaries of Gold & Stone
              </a>
              <a href="#chronicles" className="block hover:text-[var(--ink)] transition-colors">
                Lanterns of the Tenth Night
              </a>
            </div>

            <div className="space-y-3">
              <span className="uppercase tracking-[0.2em] text-[var(--ink)] font-semibold block">
                Archive
              </span>
              <a href="#archive" className="block hover:text-[var(--ink)] transition-colors">
                Voices of Nainava
              </a>
              <a href="#chronicles" className="block hover:text-[var(--ink)] transition-colors">
                Cartography of 61 AH
              </a>
              <a href="#archive" className="block hover:text-[var(--ink)] transition-colors">
                Oral Elegies
              </a>
            </div>

            <div className="space-y-3">
              <span className="uppercase tracking-[0.2em] text-[var(--ink)] font-semibold block">
                Nainava
              </span>
              <p className="leading-relaxed">
                A cinematic archive dedicated to the history, architecture, and moral legacy of Karbala.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[var(--hairline)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
            <span>NAINAVA · نينوى</span>
            <span>Chronicles of Karbala · 61 AH</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
