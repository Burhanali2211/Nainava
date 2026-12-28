import React from "react";
import Link from "next/link";
import CinemaNav from "@/components/karbala/CinemaNav";
import PrayerText from "./PrayerText";
import { PRAYER_KINDS, Prayer } from "@/lib/prayers-data";

export default function PrayerPage({ prayer, rows }: { prayer: Prayer; rows: string[][] }) {
  const k = PRAYER_KINDS[prayer.kind];
  const link = "underline hover:text-[var(--crimson)]";
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />
      <article className="max-w-3xl mx-auto px-5 sm:px-10 pt-28 pb-16">
        <nav aria-label="Breadcrumb" className="mb-6 flex gap-2 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
          <Link href={`/${prayer.kind}`} className="hover:text-[var(--crimson)]">{k.label}</Link>
          <span aria-hidden>/</span>
          <span className="text-[var(--gold)]">{prayer.name}</span>
        </nav>
        <p dir="rtl" className="font-arabic text-4xl text-[var(--gold)] leading-[2] text-left"><bdi>{prayer.arabic}</bdi></p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold">{prayer.name}</h1>
        <p className="mt-4 text-base leading-relaxed">{prayer.about}</p>
        <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Recite: {prayer.when}</p>

        <div className="n-wait-video relative mt-8 bg-[var(--surface)]">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${prayer.video.id}`}
            title={`${prayer.name} recitation`}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            className="relative w-full aspect-video"
          />
        </div>
        <p className="mt-2 mb-10 text-xs text-[var(--muted)]">
          Video: <a href={prayer.video.channelUrl} target="_blank" rel="noopener noreferrer" className={link}>{prayer.video.channel}</a> on YouTube.
        </p>

        <PrayerText rows={rows} />

        <p className="mt-8 text-xs text-[var(--muted)]">
          Arabic text, transliteration and translation from{" "}
          <a href={prayer.source} target="_blank" rel="noopener noreferrer" className={link}>Duas.org</a>, with thanks.
        </p>
      </article>
    </main>
  );
}
