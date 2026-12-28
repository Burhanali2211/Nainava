import { photo } from "@/lib/photo";
import { RECITER } from "@/lib/reciter-data";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import RecitationHero from "@/components/karbala/RecitationHero";
import RecitationSearch from "@/components/karbala/RecitationSearch";
import { POET, RECITATION_TYPES, RecitationType, getRecitations } from "@/lib/recitations-data";

export const metadata: Metadata = {
  title: "Recitations — Kashmiri Manqabat & Noha",
  description: "Kashmiri and Urdu Manqabat and Noha of the Ahlul Bayt (ع), arranged by personality.",
  alternates: { canonical: "/recitation" },
};

export default function RecitationPage() {
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />
      <RecitationHero
        image="/images/karbala/hero-nainava.jpg"
        urdu="کلام"
        title="Recitations"
        description={`Where a poet’s ink turns into devotion and a mourner’s tear into a promise. Kashmiri and Urdu kalam by ${POET}.`}
        verse={{ arabic: "مَنْ قَالَ فِينَا بَيْتَ شِعْرٍ بَنَى اللَّهُ لَهُ بَيْتًا فِي الْجَنَّةِ", translation: "Whoever writes one verse of poetry for us, God builds for him a house in Paradise.", source: "Imam al-Sadiq ﵇ · ‘Uyun Akhbar al-Rida" }}
      />

      <RecitationSearch>
        <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-10 sm:py-16 grid grid-cols-2 gap-3 sm:gap-10">
          {(Object.keys(RECITATION_TYPES) as RecitationType[]).map((type) => {
            const t = RECITATION_TYPES[type];
            return (
              <Link key={type} href={`/recitation/${type}`} className="n-media group relative block aspect-[3/5] sm:aspect-[4/5] lg:aspect-[5/4] overflow-hidden bg-[var(--surface)]">
                <img {...photo(t.image, "(min-width: 768px) 50vw, 100vw")} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-10 text-[#F5EFE6]">
                  <p className="font-urdu text-2xl sm:text-4xl text-[#D1A954] leading-[2] mb-2 sm:mb-3">{t.urdu}</p>
                  <h2 className="font-display text-xl sm:text-5xl font-semibold uppercase tracking-[0.04em] sm:tracking-[0.06em]">{t.label}</h2>
                  <p className="hidden sm:block mt-3 text-sm text-[#F5EFE6]/80 max-w-md leading-relaxed">{t.blurb}</p>
                  <span className="mt-3 sm:mt-5 inline-flex items-center gap-1.5 text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] font-semibold text-[#D1A954]">
                    {getRecitations(type).length} recitations
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </section>
      </RecitationSearch>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-12 sm:pb-16">
        <Link href={RECITER.href} className="group flex items-center gap-5 sm:gap-8 border-y border-[var(--hairline)] py-8">
          <img src={RECITER.image} alt="" className="w-20 h-20 sm:w-28 sm:h-28 rounded-full object-cover ring-1 ring-[var(--gold)]" />
          <span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--crimson)]">Poet · Reciter</span>
            <span className="mt-1 block font-display text-2xl sm:text-4xl group-hover:text-[var(--gold)]">{RECITER.name}</span>
            <span className="mt-1 block text-sm text-[var(--muted)]">About him and his YouTube channel</span>
          </span>
        </Link>
      </section>

    </main>
  );
}
