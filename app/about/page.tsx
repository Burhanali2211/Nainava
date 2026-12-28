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
      <section className="max-w-6xl mx-auto px-5 sm:px-10 py-20 sm:py-28">
        <Reveal>
          <div className="rounded-3xl bg-[#0F0B09] border border-[#D1A954]/25 px-5 py-10 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <figure className="lg:col-span-5 w-full max-w-[400px] mx-auto">
              <div className="rounded-t-full rounded-b-2xl border border-[#D1A954]/60 p-2">
                <div className="relative overflow-hidden rounded-t-full rounded-b-xl border border-[#D1A954]/30">
                  <img
                    {...photo(DEVELOPER.photo)}
                    alt="Burhan Ali with a hand on his heart among mourners"
                    width={1200}
                    height={1500}
                    loading="lazy"
                    className="w-full aspect-[4/5] object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0807] via-[#0A0807]/70 to-transparent pt-20 pb-4 text-center">
                    <p dir="rtl" lang="ar" className="font-arabic text-3xl sm:text-4xl text-[#E3C27A]">
                      لَبَّيْكَ يَا حُسَيْن
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.34em] text-[#F5EFE6]/70">
                      Labbaik Ya Hussain
                    </p>
                  </div>
                </div>
              </div>
            </figure>

            <div className="lg:col-span-7 text-center lg:text-left">
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#D1A954]">
                Creator &amp; Developer
              </span>
              <p dir="rtl" lang="ur" className="mt-4 font-arabic text-3xl text-[#D1A954] lg:text-right lg:[direction:ltr]">
                برہان علی
              </p>
              <h2 className="mt-1 font-display text-4xl sm:text-5xl text-[#F5EFE6] tracking-[0.04em]">BURHAN ALI</h2>
              <blockquote className="mt-7 font-editorial italic text-2xl sm:text-3xl leading-snug text-[#F5EFE6]">
                “NAINAVA is the work closest to my heart.”
              </blockquote>
              <p className="mt-5 text-sm sm:text-base text-[#F5EFE6]/80 leading-loose">
                I made it out of love for the Ahlul Bayt ﵈, so that their story, and the noha and manqabat written
                in their love, can be read and heard by anyone, anywhere. If one person remembers Hazrat Imam
                Hussain ﵇ a little more because of this website, the work is worth it.
              </p>
              <p className="mt-4 text-sm text-[#F5EFE6]/60 leading-loose">
                I am a software developer and IoT engineer from Kashmir, working with Easyio Technologies. I design
                and build websites, apps and connected hardware.
              </p>
              <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#9E1B1B] text-white text-xs font-semibold uppercase tracking-[0.2em] hover:opacity-90"
                >
                  <span>Contact me</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={DEVELOPER.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-[#D1A954]/40 text-[#F5EFE6] hover:border-[#D1A954] hover:text-[#D1A954] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  <span>My website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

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
