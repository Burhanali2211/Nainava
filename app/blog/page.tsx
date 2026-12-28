"use client";

import { photo } from "@/lib/photo";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Search,
  X,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import Reveal from "@/components/karbala/Reveal";
import { BLOG_ARTICLES, SEO_KEYWORDS_20 } from "@/lib/editorial-data";

const CATEGORIES = [
  "All",
  "Nainava & Karbala",
  "Ahlulbayt",
  "History",
  "Hadith & Quran",
] as const;

const PER_PAGE = 6;

export default function BlogPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);

  const lead = BLOG_ARTICLES[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((a) => {
      const matchCat = category === "All" || a.category === category;
      const matchQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.keywords.some((k) => k.toLowerCase().includes(q)) ||
        a.references.some((r) => r.book.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [category, query]);

  useEffect(() => {
    setPage(1);
  }, [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PER_PAGE;
  const visible = filtered.slice(start, start + PER_PAGE);

  const goToPage = (target: number) => {
    setPage(Math.min(Math.max(1, target), totalPages));
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />

      {/* Full-Bleed #1 Nainava Pillar Guide Hero */}
      <section className="relative min-h-[82vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            {...photo(lead.image)}
            alt={lead.title}
            className="w-full h-full object-cover object-center animate-ambient-drift select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0807]/92 via-[#0A0807]/58 to-transparent" />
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
            THE NAINAVA JOURNAL · AUTHENTIC AHLULBAYT GUIDES WITH REFERENCES
          </span>
          <p className="animate-hero-rise font-arabic text-2xl sm:text-3xl text-[#D1A954] mb-2">
            {lead.arabicTitle}
          </p>
          <h1 className="animate-hero-rise-delay-1 font-display text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#F5EFE6] tracking-[0.03em] leading-[1.03] max-w-4xl">
            {lead.title}
          </h1>
          <p className="animate-hero-rise-delay-2 mt-4 text-sm sm:text-base text-[#F5EFE6]/85 max-w-2xl leading-relaxed">
            {lead.excerpt}
          </p>

          <div className="animate-hero-rise-delay-2 mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={`/blog/${lead.slug}`}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F5EFE6] hover:bg-white text-[#0A0807] text-xs font-semibold uppercase tracking-[0.18em] rounded-sm transition-colors"
            >
              <span>Read Pillar Guide · {lead.readTime}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <span className="text-xs uppercase tracking-[0.18em] text-[#D1A954]">
              Sources: Tarikh al-Tabari · Kitab al-Irshad
            </span>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <div ref={listRef} className="scroll-mt-24" />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-8 border-b border-[var(--hairline)] space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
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

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Nainava, Ahlulbayt, Hadith..."
              aria-label="Search Journal articles"
              className="w-full pl-9 pr-9 py-2.5 bg-transparent border-b border-[var(--hairline)] focus:border-[var(--crimson)] text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-mono text-[var(--muted)]">
          <span>WRITTEN IN SIMPLE ENGLISH WITH PRIMARY ISLAMIC SOURCES</span>
          <span>
            {filtered.length === 0
              ? "0 ARTICLES"
              : `SHOWING ${start + 1}–${Math.min(start + PER_PAGE, filtered.length)} OF ${filtered.length}`}
          </span>
        </div>
      </section>

      {/* Borderless Editorial Essay Rows */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-10 sm:py-16">
        {visible.length === 0 ? (
          <div className="py-16 text-center space-y-4">
            <p className="text-sm text-[var(--muted)]">
              No article matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="px-5 py-2 border border-[var(--hairline)] hover:border-[var(--ink)] text-xs uppercase tracking-[0.2em]"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[var(--hairline)]">
            {visible.map((article, idx) => (
              <Reveal key={article.slug} delayMs={idx * 35}>
                <Link
                  href={`/blog/${article.slug}`}
                  className="group py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-5 relative aspect-[16/10] overflow-hidden bg-[var(--surface)]">
                    <img
                      {...photo(article.image)}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.22em] text-[#D1A954]">
                      {article.category} · {article.readTime}
                    </span>
                  </div>

                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-4">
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

                    <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-[var(--muted)]">
                      <span className="inline-flex items-center gap-1.5 text-[var(--gold)]">
                        <BookOpen className="w-3.5 h-3.5" />
                        Verified Sources:
                      </span>
                      <span>
                        {article.references.map((r) => r.book).join(" · ")}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-2 pt-2 text-xs uppercase tracking-[0.2em] font-semibold text-[var(--crimson)]">
                      <span>Read Full Guide</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Journal pagination"
            className="mt-12 pt-10 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-4"
          >
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage <= 1}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--hairline)] text-xs uppercase tracking-[0.18em] disabled:opacity-35 hover:border-[var(--ink)] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => goToPage(n)}
                  className={`w-10 h-10 text-xs font-mono border transition-colors ${
                    n === safePage
                      ? "bg-[var(--crimson)] border-[var(--crimson)] text-white font-semibold"
                      : "border-[var(--hairline)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage >= totalPages}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--hairline)] text-xs uppercase tracking-[0.18em] disabled:opacity-35 hover:border-[var(--ink)] transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </nav>
        )}
      </section>

      {/* 20 Core Nainava & Ahlulbayt Topics Strip (Internal SEO Discovery) */}
      <section className="border-t border-[var(--hairline)] py-16 px-5 sm:px-10">
        <div className="max-w-[1440px] mx-auto">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[var(--gold)] block mb-2">
            TOPIC INDEX · 20 CORE GUIDES
          </span>
          <h2 className="font-display text-2xl sm:text-3xl text-[var(--ink)] mb-6">
            EXPLORE NAINAVA & AHLULBAYT TOPICS
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {SEO_KEYWORDS_20.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => {
                  setCategory("All");
                  setQuery(kw.split(" ")[0]);
                  listRef.current?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-3.5 py-2 border border-[var(--hairline)] hover:border-[var(--crimson)] hover:text-[var(--crimson)] text-xs tracking-wide text-[var(--muted)] transition-colors"
              >
                {kw}
              </button>
            ))}
          </div>
        </div>
      </section>

      <CinemaFooter />
    </main>
  );
}
