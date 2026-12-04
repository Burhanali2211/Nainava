"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import Reveal from "@/components/karbala/Reveal";
import { BLOG_ARTICLES } from "@/lib/editorial-data";

const CATEGORIES = ["All", "History", "Architecture", "Poetry & Elegy", "Geography"] as const;

export default function BlogPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const lead = BLOG_ARTICLES[0];
  const filtered =
    category === "All"
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === category);

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />

      {/* Full-Bleed Lead Essay Banner */}
      <section className="relative min-h-[82vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={lead.image}
            alt={lead.title}
            className="w-full h-full object-cover object-center animate-ambient-drift select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0807]/90 via-[#0A0807]/55 to-transparent" />
          <div
            className="absolute inset-x-0 bottom-0 h-52 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, var(--canvas) 0%, var(--scrim-mid) 50%, transparent 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pb-16 sm:pb-24 pt-36">
          <span className="animate-hero-rise text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D1A954] block mb-3">
            THE NAINAVA JOURNAL · LEAD ESSAY
          </span>
          <p className="animate-hero-rise font-arabic text-2xl sm:text-3xl text-[#D1A954] mb-2">
            {lead.arabicTitle}
          </p>
          <h1 className="animate-hero-rise-delay-1 font-display text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#F5EFE6] tracking-[0.03em] leading-[1.02] max-w-4xl">
            {lead.title}
          </h1>
          <p className="animate-hero-rise-delay-2 mt-4 text-sm sm:text-base text-[#F5EFE6]/80 max-w-xl leading-relaxed">
            {lead.excerpt}
          </p>

          <div className="animate-hero-rise-delay-2 mt-8">
            <Link
              href={`/blog/${lead.slug}`}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F5EFE6] hover:bg-white text-[#0A0807] text-xs font-semibold uppercase tracking-[0.18em] rounded-sm transition-colors"
            >
              <span>Read Lead Essay · {lead.readTime}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Filter Strip */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-6 pb-6 border-b border-[var(--hairline)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`text-xs uppercase tracking-[0.2em] pb-2 border-b-2 transition-colors ${
                category === c
                  ? "border-[var(--crimson)] text-[var(--ink)] font-semibold"
                  : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono text-[var(--muted)]">
          {filtered.length} ESSAYS
        </span>
      </section>

      {/* Hairline Editorial Essay Rows (Zero Boxy Cards) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-10 sm:py-16">
        <div className="divide-y divide-[var(--hairline)]">
          {filtered.map((article, idx) => (
            <Reveal key={article.slug} delayMs={idx * 45}>
              <Link
                href={`/blog/${article.slug}`}
                className="group py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 relative aspect-[16/10] overflow-hidden bg-[var(--surface)]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.22em] text-[#D1A954]">
                    {article.category} · {article.readTime}
                  </span>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                      {article.date} · {article.author}
                    </span>
                    <span className="font-arabic text-lg text-[var(--gold)] hidden sm:inline">
                      {article.arabicTitle}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-4xl font-medium text-[var(--ink)] group-hover:text-[var(--crimson)] transition-colors leading-tight">
                    {article.title}
                  </h2>

                  <p className="font-editorial text-lg sm:text-xl text-[var(--muted)] leading-relaxed max-w-2xl">
                    {article.excerpt}
                  </p>

                  <span className="inline-flex items-center gap-2 pt-2 text-xs uppercase tracking-[0.2em] font-semibold text-[var(--crimson)]">
                    <span>Read Essay</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CinemaFooter />
    </main>
  );
}
