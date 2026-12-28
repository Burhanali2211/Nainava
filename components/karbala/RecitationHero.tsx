import { photo } from "@/lib/photo";
import React from "react";
import Link from "next/link";

interface Crumb {
  label: string;
  href?: string;
}

interface RecitationHeroProps {
  image: string;
  urdu: string;
  title: string;
  description: string;
  crumbs?: Crumb[];
  eyebrow?: string;
  /** A line from the Quran or the Imams, shown under the title */
  verse?: { arabic: string; translation: string; source: string };
}

/** Full-bleed hero matching the Manqabat and Noha pages. */
export default function RecitationHero({ image, urdu, title, description, crumbs, eyebrow, verse }: RecitationHeroProps) {
  return (
    <section
      className={`relative w-full flex items-end overflow-hidden ${verse ? "min-h-[76vh]" : "min-h-[60vh]"}`}
    >
      <div className="absolute inset-0 z-0">
        <img {...photo(image)} alt="" className="w-full h-full object-cover object-center animate-ambient-drift select-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0807]/90 via-[#0A0807]/55 to-transparent" />
        <div
          className="absolute inset-x-0 bottom-0 h-48 pointer-events-none"
          style={{ background: "linear-gradient(to top, var(--canvas) 0%, var(--scrim-mid) 50%, transparent 100%)" }}
        />
      </div>

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-12 sm:pb-16 pt-32">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 mb-4 text-[11px] uppercase tracking-[0.2em] text-[#F5EFE6]/70">
            {crumbs.map((c, i) => (
              <React.Fragment key={c.label}>
                {i > 0 && <span aria-hidden>/</span>}
                {c.href ? (
                  <Link href={c.href} className="hover:text-[#D1A954] transition-colors">{c.label}</Link>
                ) : (
                  <span className="text-[#D1A954]">{c.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
        {eyebrow && (
          <span className="animate-hero-rise text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D1A954] block mb-3">
            {eyebrow}
          </span>
        )}
        <p dir="rtl" className="animate-hero-rise font-urdu text-3xl sm:text-4xl text-[#D1A954] mb-6 leading-[2] text-left">
          <bdi>{urdu.split(" صلی ")[0]}</bdi>
          {urdu.includes(" صلی ") && (
            <bdi className="block mt-5 text-xl sm:text-2xl leading-[2.4]">صلی {urdu.split(" صلی ")[1]}</bdi>
          )}
        </p>
        <h1
          className={`animate-hero-rise-delay-1 font-display font-semibold text-[#F5EFE6] tracking-[0.04em] uppercase ${
            verse ? "text-5xl sm:text-7xl lg:text-[6.5rem] leading-[0.95]" : "text-4xl sm:text-6xl lg:text-7xl leading-[1.05]"
          }`}
        >
          {title}
        </h1>
        {verse && (
          <blockquote className="animate-hero-rise-delay-2 mt-6 max-w-2xl border-l-2 border-[#D1A954] pl-4 sm:pl-6">
            <p dir="rtl" lang="ar" className="font-arabic text-xl sm:text-3xl leading-[2] text-[#D1A954] text-left">
              <bdi>{verse.arabic}</bdi>
            </p>
            <p className="mt-2 text-base sm:text-xl text-[#F5EFE6] leading-relaxed">&ldquo;{verse.translation}&rdquo;</p>
            <footer className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#F5EFE6]/60">{verse.source}</footer>
          </blockquote>
        )}
        <p className="animate-hero-rise-delay-2 mt-4 text-sm sm:text-base text-[#F5EFE6]/80 max-w-xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
