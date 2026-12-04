"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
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
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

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
      <section className="relative min-h-[75vh] w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover object-center select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807] via-[#0A0807]/55 to-[#0A0807]/30" />
        </div>

        <div className="relative z-10 max-w-4xl w-full mx-auto px-5 sm:px-10 pb-14 sm:pb-20 pt-36">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#F5EFE6]/75 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Journal</span>
          </Link>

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
            By {article.author}
          </p>
        </div>
      </section>

      {/* Editorial Body */}
      <article className="max-w-3xl mx-auto px-5 sm:px-10 py-16 sm:py-24 space-y-12">
        <p className="font-editorial italic text-2xl sm:text-3xl text-[var(--ink)] leading-snug">
          {article.excerpt}
        </p>

        {article.sections.map((section, idx) => (
          <Reveal key={idx}>
            <section className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink)]">
                {section.heading}
              </h2>
              <p className="font-editorial text-xl sm:text-[1.35rem] text-[var(--muted)] leading-[1.75]">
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
      </article>

      {/* Related Essays */}
      <section className="border-t border-[var(--hairline)] py-16 sm:py-24 px-5 sm:px-10">
        <div className="max-w-[1440px] mx-auto">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[var(--gold)] block mb-2">
            CONTINUE READING
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)] mb-10">
            FROM THE JOURNAL
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {related.map((rel) => (
              <Link key={rel.slug} href={`/blog/${rel.slug}`} className="group block">
                <div className="relative aspect-video overflow-hidden bg-[var(--surface)]">
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--gold)] block mt-4">
                  {rel.category} · {rel.readTime}
                </span>
                <h3 className="font-display text-2xl text-[var(--ink)] group-hover:text-[var(--crimson)] transition-colors mt-1 flex items-center gap-2">
                  <span>{rel.title}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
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
