import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import RecitationHero from "@/components/karbala/RecitationHero";
import { PRAYER_KINDS, PrayerKind, getPrayers } from "@/lib/prayers-data";

export default function PrayerList({ kind }: { kind: PrayerKind }) {
  const k = PRAYER_KINDS[kind];
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />
      <RecitationHero
        image={k.image}
        urdu={k.arabic}
        title={k.label}
        description={k.description}
        verse={k.verse}
        crumbs={[{ label: "Home", href: "/" }, { label: k.label }]}
      />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-10 sm:py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {getPrayers(kind).map((p) => (
          <Link key={p.slug} href={`/${kind}/${p.slug}`} className="group flex flex-col border border-[var(--hairline)] hover:border-[var(--gold)] p-6 transition-colors">
            <p dir="rtl" className="font-arabic text-3xl text-[var(--gold)] leading-[2] text-left"><bdi>{p.arabic}</bdi></p>
            <h2 className="mt-2 font-display text-2xl group-hover:text-[var(--crimson)] transition-colors">{p.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{p.about}</p>
            <span className="mt-auto pt-5 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
              {p.when} <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--crimson)]" />
            </span>
          </Link>
        ))}
      </section>
      <CinemaFooter />
    </main>
  );
}
