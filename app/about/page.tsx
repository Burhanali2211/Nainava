import { photo } from "@/lib/photo";
import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import Reveal from "@/components/karbala/Reveal";
import { DEVELOPER } from "@/lib/developer";

export const metadata = {
  title: "About NAINAVA — Curatorial Charter",
  description:
    "The mission, historical methodology, and artistic principles behind the NAINAVA digital archive of Karbala.",
};

const PRINCIPLES = [
  {
    num: "١",
    title: "Respectful Visuals",
    body: "Every image honors Islamic tradition by focusing on architecture, desert light, water, and calligraphy without showing sacred faces.",
  },
  {
    num: "٢",
    title: "Trusted History",
    body: "Every chapter is based on well-known early history books like al-Tabari and Abu Mikhnaf, along with authentic speeches from 61 AH.",
  },
  {
    num: "٣",
    title: "Easy to Read for Everyone",
    body: "Classic Arabic, Urdu, Persian, and Kashmiri noha lyrics are shared alongside simple Roman transliteration and clear English meaning.",
  },
];

/** A small gold divider between parts of the page. */
function Ornament() {
  return (
    <div className="flex items-center justify-center gap-4 text-[var(--gold)]" aria-hidden="true">
      <span className="h-px w-16 bg-current opacity-50" />
      <span className="w-2 h-2 rotate-45 border border-current" />
      <span className="h-px w-16 bg-current opacity-50" />
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />

      {/* Full-Bleed Dawn Header */}
      <section className="relative min-h-[72vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            {...photo("/images/karbala/desert-dawn.jpg")}
            alt="Desert horizon of Nainava at dawn"
            className="w-full h-full object-cover object-center animate-ambient-drift select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0807]/85 via-[#0A0807]/50 to-transparent" />
          <div className="hero-fade absolute inset-x-0 bottom-0 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-14 sm:pb-20 pt-36">
          <span className="animate-hero-rise text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D1A954] block mb-3">
            CURATORIAL CHARTER
          </span>
          <p className="animate-hero-rise font-arabic text-3xl text-[#D1A954] mb-2">
            عَنْ نَيْنَوَى
          </p>
          <h1 className="animate-hero-rise-delay-1 font-display text-5xl sm:text-7xl lg:text-[6.5rem] font-semibold text-[#F5EFE6] tracking-[0.04em] leading-[0.95]">
            ABOUT NAINAVA
          </h1>
        </div>
      </section>

      {/* Editorial Manifesto */}
      <section className="max-w-4xl mx-auto px-5 sm:px-10 pt-20 sm:pt-28 text-center">
        <Reveal>
          <Ornament />
          <p className="mt-10 font-editorial italic text-3xl sm:text-5xl text-[var(--ink)] leading-snug text-balance">
            A quiet home for the story of Karbala, its shrines and the poetry written in love.
          </p>
          <p className="mt-8 text-base sm:text-lg text-[var(--muted)] leading-loose max-w-2xl mx-auto">
            NAINAVA takes its name from the ancient plain where Hazrat Imam Hussain ibn Ali ﵇ and his companions
            camped on the second of Muharram, 61 AH. Here, the history, speeches, noha and manqabat are gathered in
            one calm place, written so that everyone can read them.
          </p>
        </Reveal>
      </section>

      {/* Principles */}
      <section className="max-w-6xl mx-auto px-5 sm:px-10 pt-20 sm:pt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRINCIPLES.map((p) => (
            <Reveal key={p.num} className="h-full">
              <div className="h-full rounded-2xl border border-[var(--card-border)] border-t-2 border-t-[var(--gold)] bg-[var(--surface)]/50 px-7 py-9 text-center">
                <span className="font-arabic text-4xl text-[var(--gold)]" aria-hidden="true">
                  {p.num}
                </span>
                <h2 className="mt-4 font-display text-2xl text-[var(--ink)]">{p.title}</h2>
                <p className="mt-4 text-sm text-[var(--muted)] leading-loose">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Developer & Creator Section */}
      <section className="relative mt-20 sm:mt-28 overflow-hidden bg-[#0C0908] border-y border-[#D1A954]/25">
        <div className="about-stars absolute inset-0" aria-hidden="true" />
        <Reveal>
          <div className="relative max-w-6xl mx-auto px-5 sm:px-10 py-16 sm:py-24 grid grid-cols-1 md:grid-cols-12 gap-14 md:gap-10 lg:gap-16 items-center">
            <figure className="md:col-span-5 relative w-full max-w-[400px] mx-auto pt-4">
              <div className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(209,169,84,0.22),transparent)]" aria-hidden="true" />
              <span className="absolute left-1/2 top-0 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#D1A954]" aria-hidden="true" />
              <div className="relative mt-3 aspect-[4/5]">
                <svg width="0" height="0" className="absolute" aria-hidden="true">
                  <clipPath id="mihrab" clipPathUnits="objectBoundingBox">
                    <path d="M0,1 L0,0.36 C0,0.2 0.22,0.09 0.5,0 C0.78,0.09 1,0.2 1,0.36 L1,1 Z" />
                  </clipPath>
                </svg>
                <img
                  {...photo(DEVELOPER.photo)}
                  alt="Burhan Ali with a hand on his heart among mourners"
                  width={1200}
                  height={1200}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-[32%_center] [clip-path:url(#mihrab)]"
                />
                <svg
                  viewBox="0 0 100 125"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full overflow-visible text-[#D1A954]"
                  fill="none"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path d="M0,125 L0,45 C0,25 22,11 50,0 C78,11 100,25 100,45 L100,125 Z" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                  <path d="M-3.5,128 L-3.5,45 C-3.5,23 20,8 50,-4 C80,8 103.5,23 103.5,45 L103.5,128 Z" strokeWidth="1" opacity="0.4" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <figcaption className="relative -mt-9 mx-auto w-[86%] border border-[#D1A954]/70 bg-[#0C0908] px-4 py-3 text-center shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
                <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl text-[#E3C27A]">
                  لَبَّيْكَ يَا حُسَيْن
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.34em] text-[#F5EFE6]/65">Labbaik Ya Hussain</p>
              </figcaption>
            </figure>

            <div className="md:col-span-7 text-center md:text-left">
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#D1A954]">
                Creator &amp; Developer
              </span>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl text-[#F5EFE6] tracking-[0.05em]">
                BURHAN ALI
              </h2>
              <p className="mt-2 font-arabic text-2xl sm:text-3xl text-[#D1A954]">
                <span dir="rtl" lang="ur">برہان علی</span>
              </p>
              <div className="mt-6 flex items-center justify-center md:justify-start gap-3 text-[#D1A954]" aria-hidden="true">
                <span className="h-px w-14 bg-current opacity-60" />
                <span className="w-1.5 h-1.5 rotate-45 bg-current" />
                <span className="h-px w-14 bg-current opacity-60" />
              </div>
              <blockquote className="mt-6 font-editorial italic text-3xl sm:text-4xl leading-tight text-[#F5EFE6] text-balance">
                “NAINAVA is the work closest to my heart.”
              </blockquote>
              <p className="mt-6 max-w-xl mx-auto md:mx-0 text-sm sm:text-base text-[#F5EFE6]/80 leading-loose">
                I made it out of love for the Ahlul Bayt ﵈, so that their story, and the noha and manqabat written
                in their love, can be read and heard by anyone, anywhere. If one person remembers Hazrat Imam
                Hussain ﵇ a little more because of this website, the work is worth it.
              </p>
              <p className="mt-4 max-w-xl mx-auto md:mx-0 text-sm text-[#F5EFE6]/60 leading-loose">
                I am a software developer and IoT engineer from Kashmir, working with Easyio Technologies. I design
                and build websites, apps and connected hardware.
              </p>
              <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#9E1B1B] border border-[#9E1B1B] text-white text-xs font-semibold uppercase tracking-[0.2em] hover:opacity-90"
                >
                  <span>Contact me</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={DEVELOPER.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#D1A954]/40 text-[#F5EFE6] hover:border-[#D1A954] hover:text-[#D1A954] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  <span>My website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-10 pb-20 sm:pb-28">
        <div className="mt-14 flex flex-wrap items-center justify-center gap-8">
          <Link
            href="/recitation/noha"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--crimson)] hover:underline"
          >
            <span>Explore Noha & Lyrics</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--ink)] hover:text-[var(--crimson)] transition-colors"
          >
            <span>Read the Journal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <CinemaFooter />
    </main>
  );
}
