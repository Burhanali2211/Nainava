"use client";

import { photo } from "@/lib/photo";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, HelpCircle } from "lucide-react";
import CinemaNav from "./CinemaNav";
import CinemaFooter from "./CinemaFooter";
import Reveal from "./Reveal";
import { BLOG_ARTICLES, BlogArticle } from "@/lib/editorial-data";

interface BlogReaderProps {
  article: BlogArticle;
}

export default function BlogReader({ article }: BlogReaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      {/* Razor-thin GPU Reading Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[3px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-[var(--crimson)] origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>

      <CinemaNav />

      {/* Full-Bleed Article Header */}
      <section className="relative min-h-[76vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            {...photo(article.image)}
            alt={article.title}
            className="w-full h-full object-cover object-center animate-ambient-drift select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807] via-[#0A0807]/58 to-[#0A0807]/30" />
        </div>

        <div className="relative z-10 max-w-4xl w-full mx-auto px-5 sm:px-10 pb-14 sm:pb-20 pt-36">
          <nav aria-label="Breadcrumb" className="mb-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#F5EFE6]/75 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>NAINAVA Journal</span>
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[#D1A954] mb-3">
            <span>{article.category}</span>
            <span>·</span>
            <span>{article.readTime}</span>
            <span>·</span>
            <span>{article.date}</span>
          </div>

          <p className="font-arabic text-2xl sm:text-3xl text-[#D1A954] mb-2">
            {article.arabicTitle}
          </p>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F5EFE6] leading-[1.06]">
            {article.title}
          </h1>

          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#F5EFE6]/70">
            By {article.author} · Verified Historical Sources Included
          </p>
        </div>
      </section>

      {/* Editorial Body */}
      <article className="max-w-3xl mx-auto px-5 sm:px-10 py-14 sm:py-24 space-y-12">
        <p className="font-editorial italic text-2xl sm:text-3xl text-[var(--ink)] leading-snug">
          {article.excerpt}
        </p>

        {/* Quick Table of Contents */}
        <div className="py-6 border-y border-[var(--hairline)] space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--crimson)] block">
            IN THIS GUIDE
          </span>
          <ol className="space-y-2 text-sm text-[var(--muted)]">
            {article.sections.map((sec, idx) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className="hover:text-[var(--crimson)] transition-colors inline-flex items-baseline gap-2.5"
                >
                  <span className="font-mono text-xs text-[var(--gold)]">
                    0{idx + 1}
                  </span>
                  <span>{sec.heading}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="#verified-sources"
                className="hover:text-[var(--crimson)] transition-colors inline-flex items-baseline gap-2.5"
              >
                <span className="font-mono text-xs text-[var(--gold)]">
                  0{article.sections.length + 1}
                </span>
                <span>Authentic References & Sources</span>
              </a>
            </li>
          </ol>
        </div>

        {/* Main Sections */}
        {article.sections.map((section) => (
          <Reveal key={section.id}>
            <section id={section.id} className="scroll-mt-28 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink)]">
                {section.heading}
              </h2>
              <p className="font-editorial text-xl sm:text-[1.35rem] text-[var(--muted)] leading-[1.8]">
                {section.body}
              </p>
            </section>
          </Reveal>
        ))}

        {/* Monumental Pull Quote */}
        <Reveal>
          <blockquote className="my-12 py-10 border-y border-[var(--hairline)] font-display text-2xl sm:text-4xl text-[var(--crimson)] leading-snug">
            &ldquo;{article.pullQuote}&rdquo;
          </blockquote>
        </Reveal>

        {/* Quick Q&A (People Also Ask / FAQ) */}
        {article.faqs.length > 0 && (
          <Reveal>
            <section className="space-y-6 pt-4">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--crimson)]">
                <HelpCircle className="w-4 h-4" />
                <span>COMMON QUESTIONS</span>
              </div>
              <div className="divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
                {article.faqs.map((faq, i) => (
                  <div key={i} className="py-6 space-y-2">
                    <h3 className="font-display text-xl text-[var(--ink)]">
                      {faq.question}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {/* Authentic Historical & Hadith References */}
        <Reveal>
          <section
            id="verified-sources"
            className="scroll-mt-28 pt-8 border-t border-[var(--hairline)] space-y-5"
          >
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--crimson)]">
              <BookOpen className="w-4 h-4" />
              <span>AUTHENTIC REFERENCES & SOURCES</span>
            </div>
            <ul className="space-y-4">
              {article.references.map((ref, idx) => (
                <li
                  key={idx}
                  className="pl-4 border-l-2 border-[var(--gold)]/60 space-y-1"
                >
                  <p className="text-sm sm:text-base font-semibold text-[var(--ink)]">
                    {ref.book}{" "}
                    <span className="font-normal text-[var(--muted)]">
                      — {ref.author}
                    </span>
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--muted)]">
                    {ref.detail}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </article>

      {/* Related Guides */}
      <section className="border-t border-[var(--hairline)] py-16 sm:py-24 px-5 sm:px-10">
        <div className="max-w-[1440px] mx-auto">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[var(--crimson)] block mb-2">
            CONTINUE READING
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)] mb-10">
            MORE AUTHENTIC GUIDES ON NAINAVA
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {related.map((rel) => (
              <Link key={rel.slug} href={`/blog/${rel.slug}`} className="group block">
                <div className="n-media relative aspect-video overflow-hidden bg-[var(--surface)]">
                  <img
                    {...photo(rel.image)}
                    alt={rel.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--crimson)] block mt-4">
                  {rel.category} · {rel.readTime}
                </span>
                <h3 className="font-display text-xl sm:text-2xl text-[var(--ink)] group-hover:text-[var(--crimson)] transition-colors mt-1 flex items-start justify-between gap-2">
                  <span>{rel.title}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 mt-1" />
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CinemaFooter />
    </main>
  );
}
