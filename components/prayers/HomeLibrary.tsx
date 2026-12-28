import { photo } from "@/lib/photo";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import BookShelf from "./BookShelf";
import { PRAYER_KINDS, PrayerKind, getPrayers } from "@/lib/prayers-data";

export default function HomeLibrary() {
  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-14 sm:py-28">
      <figure data-m="zoom" className="mb-14 sm:mb-24 max-w-3xl mx-auto text-center">
        <blockquote className="font-editorial italic text-2xl sm:text-4xl leading-snug">
          &ldquo;My Ahlul Bayt are like the ark of Nuh: whoever comes aboard is saved.&rdquo;
        </blockquote>
        <figcaption className="mt-4 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
          Prophet Hazrat Muhammad (ص) · al-Mustadrak of al-Hakim
        </figcaption>
      </figure>
      <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--crimson)] block mb-2">READ · RECITE · REMEMBER</span>
      <h2 className="font-display text-[1.6rem] sm:text-5xl font-medium tracking-[0.04em]">THE GATE OF KNOWLEDGE</h2>
      <p className="mt-4 max-w-2xl font-editorial italic text-lg sm:text-2xl leading-snug text-[var(--muted)]">Open a book and hear Hazrat Imam Ali (ع). Raise your hands with the words of Kumayl. Send your salam to Hazrat Imam Hussain (ع) from wherever you are.</p>
      <div className="mt-7 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-5">
        {(Object.keys(PRAYER_KINDS) as PrayerKind[]).map((kind, i) => (
          <Link key={kind} href={`/${kind}`} data-m={i % 2 ? "right" : "left"} className="max-sm:active:scale-[0.97] n-media group relative block overflow-hidden h-56 sm:h-72 bg-[#0A0807] text-[#F5EFE6]">
            <img {...photo(PRAYER_KINDS[kind].image, "(min-width: 640px) 50vw, 100vw")} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-6 flex items-end justify-between gap-2 sm:gap-4">
              <div>
                <p className="font-arabic text-lg sm:text-2xl text-[#D1A954]">{PRAYER_KINDS[kind].arabic}</p>
                <h3 className="font-display text-xl sm:text-3xl">{PRAYER_KINDS[kind].label}</h3>
                <p className="mt-1 text-[9px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#F5EFE6]/70">{getPrayers(kind).length} to read and listen</p>
              </div>
              <ArrowUpRight className="w-5 h-5 shrink-0 max-sm:hidden" />
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-7 sm:mt-10">
        <p className="sm:hidden mb-3 text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">Swipe for more books →</p>
        <BookShelf swipe />
      </div>
    </section>
  );
}
