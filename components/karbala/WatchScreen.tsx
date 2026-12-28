import { photo } from "@/lib/photo";
import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Clock, MapPin } from "lucide-react";
import { ALL_CHRONICLES, MUHARRAM_SEQUENCE, ChronicleItem } from "@/lib/karbala-data";

export default function WatchScreen({ item }: { item: ChronicleItem }) {
  const step = MUHARRAM_SEQUENCE.findIndex((c) => c.id === item.id);
  const previous = step > 0 ? MUHARRAM_SEQUENCE[step - 1] : null;
  const next = step >= 0 ? MUHARRAM_SEQUENCE[step + 1] : null;
  const upNext = ALL_CHRONICLES.filter((c) => c.id !== item.id && c.id !== next?.id).slice(0, 6);
  const paragraphs = item.story ?? [item.synopsis];
  const navClass = "group flex-1 flex flex-col gap-1 rounded-xl border border-white/15 hover:border-[#D1A954] p-4 sm:p-5 transition-colors";

  return (
    <div className="min-h-screen bg-[#070504] text-[#F5EFE6]">
      <div className="max-w-5xl mx-auto px-5 sm:px-10 pt-6 pb-4 flex items-center justify-between gap-4">
        <Link
          href={step >= 0 ? "/#muharram" : "/chronicles"}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#F5EFE6]/85 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg tracking-[0.28em] text-[#F5EFE6]/90 hover:text-white">
          <span className="inline-flex items-center justify-center w-6 h-6 bg-[#C91F1F] text-white text-sm font-bold tracking-normal">N</span>
          NAINAVA
        </Link>
      </div>

      {/* A chapter has a video only when one without music was found; otherwise its picture */}
      <div className="max-w-5xl mx-auto sm:px-10">
        {item.video ? (
          <>
            <div className="n-wait-video relative aspect-video bg-black sm:rounded-xl overflow-hidden sm:border sm:border-white/10">
              <iframe
                key={item.video.id}
                src={`https://www.youtube-nocookie.com/embed/${item.video.id}?playsinline=1&rel=0`}
                title={item.video.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
            <p className="mt-3 px-5 sm:px-0 text-xs text-[#A69B8E] leading-relaxed">
              Video: {item.video.title}, by{" "}
              <a href={item.video.channelUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#D1A954]">
                {item.video.channel}
              </a>{" "}
              on{" "}
              <a href={`https://www.youtube.com/watch?v=${item.video.id}`} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#D1A954]">
                YouTube
              </a>
              .
            </p>
          </>
        ) : (
          <img {...photo(item.image, "(min-width: 1024px) 960px, 100vw")} alt="" className="w-full aspect-video object-cover sm:rounded-xl" />
        )}
      </div>

      <article className="max-w-3xl mx-auto px-5 sm:px-10 pt-10 pb-12">
        <span className="text-[11px] uppercase tracking-[0.26em] text-[#D1A954] block mb-2">
          {item.category} · {item.era}
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-medium leading-tight">{item.title}</h1>
        <p className="font-arabic text-xl sm:text-2xl text-[#D1A954] mt-2">{item.arabicTitle}</p>
        <p className="mt-4 font-editorial italic text-2xl sm:text-3xl leading-snug">{item.subtitle}</p>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.16em] text-[#A69B8E]">
          <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-[#D1A954]" />{item.location}</span>
          <span className="inline-flex items-center gap-2"><Clock className="w-4 h-4 text-[#D1A954]" />{item.duration}</span>
        </div>

        <div className="mt-8 space-y-5 text-base sm:text-lg leading-relaxed text-[#F5EFE6]/85">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <h2 className="mt-10 font-display text-xl sm:text-2xl">Moments to remember</h2>
        <ul className="mt-4 space-y-4">
          {item.narrationLines.map((line) => (
            <li key={line} className="border-l-2 border-[#C91F1F] pl-4 font-editorial italic text-lg sm:text-xl leading-snug">
              {line}
            </li>
          ))}
        </ul>

        <div className="mt-10 pt-6 border-t border-white/10">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#D1A954] mb-2">
            <BookOpen className="w-3.5 h-3.5" /> From the history books
          </span>
          <p className="text-sm text-[#A69B8E] leading-relaxed">{item.historicalNote}</p>
        </div>

        {(previous || next) && (
          <nav aria-label="Chapters" className="mt-10 flex gap-3">
            {previous ? (
              <Link href={`/watch/${previous.id}`} className={navClass}>
                <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#A69B8E]"><ArrowLeft className="w-3.5 h-3.5" /> Before</span>
                <span className="font-display text-sm sm:text-base">{previous.title}</span>
              </Link>
            ) : <span className="flex-1" />}
            {next ? (
              <Link href={`/watch/${next.id}`} className={`${navClass} items-end text-right`}>
                <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#A69B8E]">Next <ArrowRight className="w-3.5 h-3.5" /></span>
                <span className="font-display text-sm sm:text-base">{next.title}</span>
              </Link>
            ) : <span className="flex-1" />}
          </nav>
        )}
      </article>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-12 border-t border-white/10">
        <h2 className="font-display text-2xl sm:text-4xl mb-8">Keep reading</h2>
        <div className="flex gap-6 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory pb-4">
          {upNext.map((other) => (
            <Link key={other.id} href={`/watch/${other.id}`} className="group flex-none w-[78vw] sm:w-[360px] snap-start">
              <div className="relative aspect-video overflow-hidden rounded-xl bg-[#14100E]">
                <img {...photo(other.image, "360px")} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.2em] text-[#D1A954]">
                  {other.category} · {other.duration}
                </span>
              </div>
              <h3 className="font-display text-lg group-hover:text-[#C91F1F] transition-colors mt-3">{other.title}</h3>
              <p className="text-xs text-[#A69B8E] mt-1">{other.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
