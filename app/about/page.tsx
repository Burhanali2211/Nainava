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
    num: "01",
    title: "Respectful Visuals",
    body: "Every image honors Islamic tradition by focusing on architecture, desert light, water, and calligraphy without showing sacred faces.",
  },
  {
    num: "02",
    title: "Trusted History",
    body: "Every chapter is based on well-known early history books like al-Tabari and Abu Mikhnaf, along with authentic speeches from 61 AH.",
  },
  {
    num: "03",
    title: "Easy to Read for Everyone",
    body: "Classic Arabic, Urdu, Persian, and Kashmiri noha lyrics are shared alongside simple Roman transliteration and clear English meaning.",
  },
];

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
      <section className="max-w-5xl mx-auto px-5 sm:px-10 py-20 sm:py-28">
        <Reveal>
          <p className="font-editorial italic text-3xl sm:text-5xl text-[var(--ink)] leading-snug">
            NAINAVA is a digital home for the history, shrines, and poetry of Karbala.
          </p>
          <p className="mt-8 text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-3xl">
            Named after the ancient plain where Hazrat Imam Hussain ibn Ali (AS) and his companions camped on the second of Muharram, 61 AH, this site brings together clear historical chapters, visual stories, speeches, and noha lyrics in one calm, easy-to-read space.
          </p>
        </Reveal>

        <div className="mt-20 border-t border-[var(--hairline)] divide-y divide-[var(--hairline)]">
          {PRINCIPLES.map((p) => (
            <Reveal key={p.num}>
              <div className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
                <span className="md:col-span-2 text-xs font-mono text-[var(--gold)]">
                  {p.num}
                </span>
                <h2 className="md:col-span-4 font-display text-2xl sm:text-3xl text-[var(--ink)]">
                  {p.title}
                </h2>
                <p className="md:col-span-6 text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Developer & Creator Section */}
        <Reveal>
          <div className="mt-20 pt-14 border-t border-[var(--hairline)] grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5">
              <img
                {...photo(DEVELOPER.photo, "(min-width: 768px) 380px, 100vw")}
                alt="Burhan Ali with a hand on his heart among mourners"
                width={1000}
                height={1000}
                loading="lazy"
                className="w-full aspect-square md:aspect-[4/5] object-cover object-[35%_center] rounded-xl border border-[var(--card-border)]"
              />
            </div>

            <div className="md:col-span-7 space-y-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--gold)] block">
                CREATOR & DEVELOPER
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
                BURHAN ALI
              </h2>
              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                I am a software developer and IoT engineer from Kashmir, working with Easyio Technologies.
                I design and build websites, apps and connected hardware.
              </p>
              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                NAINAVA is closest to my heart. I made it out of love for the Ahlul Bayt (AS), so that their story,
                and the noha and manqabat written in their love, can be read and heard by anyone, anywhere. If one
                person remembers Hazrat Imam Hussain (AS) a little more because of this website, the work is worth it.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--crimson)] text-white text-xs font-semibold uppercase tracking-[0.2em] hover:opacity-90"
                >
                  <span>Contact me</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={DEVELOPER.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--hairline)] hover:border-[var(--crimson)] hover:text-[var(--crimson)] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  <span>My website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-wrap items-center gap-8">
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
