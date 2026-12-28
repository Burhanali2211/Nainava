import { photo } from "@/lib/photo";
import React from "react";
import Link from "next/link";
import { Play, ArrowRight } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import { AL_FURAT_CHAPTERS } from "@/lib/karbala-data";

export const metadata = {
  title: "Al-Furat — The Euphrates Essay · NAINAVA",
  description:
    "A cinematic visual essay on the Euphrates River, the Seventh of Muharram blockade, and the loyalty of Hazrat Abbas ibn Ali (AS).",
};

export default function AlFuratPage() {
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />

      {/* Full-Bleed Twilight River Hero */}
      <section className="relative min-h-[88vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            {...photo("/images/karbala/euphrates-dusk.jpg")}
            alt="The Euphrates River flowing at twilight near Karbala"
            className="w-full h-full object-cover object-center select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0807]/90 via-[#0A0807]/50 to-transparent" />
          <div
            className="absolute inset-x-0 bottom-0 h-56 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, var(--canvas) 0%, var(--scrim-mid) 45%, transparent 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-16 sm:pb-24 pt-36">
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D1A954] block mb-3">
            CINEMA ESSAY · 7 MUHARRAM 61 AH
          </span>
          <p className="font-arabic text-3xl sm:text-4xl text-[#D1A954] mb-2">
            نَهْرُ الْفُرَات · أَبُو الْفَضْلِ الْعَبَّاس
          </p>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[7rem] font-semibold text-[#F5EFE6] tracking-[0.04em] leading-[0.95] max-w-4xl">
            THE SILENCE OF AL-FURAT
          </h1>
          <p className="font-editorial italic text-2xl sm:text-3xl text-[#F5EFE6]/85 mt-4 max-w-2xl">
            How a river blocked by four thousand soldiers became a lasting symbol of mercy and loyalty.
          </p>

          <div className="mt-8">
            <Link
              href="/watch/echoes-euphrates"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[var(--crimson)] hover:opacity-90 text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] rounded-sm transition-opacity"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Screen Documentary · 49 min</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Monumental Typographic Interlude */}
      <section className="py-20 sm:py-32 px-5 sm:px-10 border-b border-[var(--hairline)]">
        <div className="max-w-5xl mx-auto">
          <blockquote className="font-display text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-[0.02em] text-[var(--ink)]">
            &ldquo;O SOUL, AFTER HUSSAIN THERE IS NO SWEETNESS IN LIFE. SHALL YOU DRINK COOL WATER WHILE HUSSAIN ENDURES THIRST?&rdquo;
          </blockquote>
          <p className="mt-6 text-xs uppercase tracking-[0.24em] text-[var(--gold)]">
            Attributed to Hazrat Abbas ibn Ali (AS) at the Banks of Al-Furat · 61 AH
          </p>
        </div>
      </section>

      {/* Full-Bleed Essay Movements */}
      <section className="py-16 sm:py-24 space-y-24 sm:space-y-32">
        {AL_FURAT_CHAPTERS.map((movement) => (
          <div key={movement.number} className="max-w-[1440px] mx-auto px-5 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-10">
              <div className="lg:col-span-5">
                <div className="flex items-baseline gap-4 mb-3">
                  <span className="text-xs font-mono tracking-[0.24em] text-[var(--crimson)]">
                    PART {movement.number}
                  </span>
                  <span className="font-arabic text-xl text-[var(--gold)]">
                    {movement.arabic}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--ink)] leading-tight">
                  {movement.title}
                </h2>
              </div>

              <div className="lg:col-span-7">
                <p className="font-editorial text-xl sm:text-2xl text-[var(--muted)] leading-relaxed">
                  {movement.body}
                </p>
              </div>
            </div>

            <div className="w-full aspect-[21/9] overflow-hidden bg-[var(--surface)]">
              <img
                {...photo(movement.image)}
                alt={movement.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </section>

      {/* Next Destination Band */}
      <section className="border-t border-[var(--hairline)] py-20 px-5 sm:px-10">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[var(--gold)] block mb-2">
              CONTINUE EXPLORING
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
              READ THE VOICES OF NAINAVA
            </h3>
          </div>
          <Link
            href="/voices"
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--crimson)] hover:underline"
          >
            <span>Enter Voices Archive</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <CinemaFooter />
    </main>
  );
}
