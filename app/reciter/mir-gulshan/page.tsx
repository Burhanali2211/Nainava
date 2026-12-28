import { photo } from "@/lib/photo";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Play, Youtube } from "lucide-react";
import CinemaNav from "@/components/karbala/CinemaNav";
import CinemaFooter from "@/components/karbala/CinemaFooter";
import { RECITER, RECITER_VIDEOS } from "@/lib/reciter-data";
import { RECITATION_TYPES, getRecitations, type RecitationType } from "@/lib/recitations-data";

export const metadata: Metadata = {
  title: "Mir Gulshan — Kashmiri Manqabat & Noha",
  description: "Mir Gulshan of Khanda, Budgam: Kashmiri and Urdu manqabat and noha, to read and to listen.",
  alternates: { canonical: RECITER.href },
};

const eyebrow = "text-[11px] font-semibold uppercase tracking-[0.28em]";

export default function MirGulshanPage() {
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />

      <section className="relative overflow-hidden bg-[#0A0807] text-[#F5EFE6]">
        <img {...photo("/images/karbala/ashura-lanterns.jpg")} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807] via-[#0A0807]/60 to-[#0A0807]/80" />
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 pt-32 pb-16 flex flex-col sm:flex-row items-start sm:items-center gap-8 sm:gap-12">
          <img
            src={RECITER.image}
            alt="Mir Gulshan reciting"
            width={160}
            height={160}
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover ring-2 ring-[#D1A954] ring-offset-4 ring-offset-[#0A0807]"
          />
          <div>
            <span className={`${eyebrow} text-[#D1A954]`}>Poet · Reciter · {RECITER.place}</span>
            <p dir="rtl" className="mt-2 mb-6 font-urdu text-3xl sm:text-4xl text-[#D1A954] leading-[2] text-left">
              <bdi>{RECITER.urdu}</bdi>
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold uppercase tracking-[0.04em]">
              {RECITER.name}
            </h1>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={RECITER.channel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#C91F1F] hover:opacity-90 text-white text-xs font-semibold uppercase tracking-[0.18em] rounded-sm"
              >
                <Youtube className="w-4 h-4" /> YouTube channel
              </a>
              <Link
                href="/recitation"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 hover:border-[#D1A954] text-xs font-semibold uppercase tracking-[0.18em] rounded-sm"
              >
                Read the kalam <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-12 sm:py-16 grid lg:grid-cols-2 gap-10">
        <div>
          <span className={`${eyebrow} text-[var(--gold)]`}>About</span>
          <p className="mt-4 font-editorial italic text-2xl sm:text-3xl leading-snug">
            A voice from the valley of Kashmir, given wholly to the family of the Prophet ﵌.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed">
            Ghulam Mohammad Mir, known as Mir Gulshan, is from Khanda in Budgam, Kashmir. He writes Kashmiri and Urdu
            manqabat in praise of the Prophet ﵌ and his Ahlul Bayt ﵈, and noha in mourning for Karbala, and recites
            them on his YouTube channel.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6">
            {(Object.keys(RECITATION_TYPES) as RecitationType[]).map((type) => (
              <Link key={type} href={`/recitation/${type}`} className="n-card group p-5">
                <span className="block font-display text-3xl sm:text-4xl">{getRecitations(type).length}</span>
                <span className="mt-1 block text-[11px] uppercase tracking-[0.2em] text-[var(--muted)] group-hover:text-[var(--gold)]">
                  {RECITATION_TYPES[type].label} to read
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <span className={`${eyebrow} text-[var(--gold)]`}>Latest from the channel</span>
          <div className="n-wait-video relative mt-4 bg-[var(--surface)]">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/videoseries?list=${RECITER.uploads}`}
              title="Latest videos from Mir Gulshan"
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              className="relative w-full aspect-video"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-16 sm:pb-24">
        <h2 className="font-display text-2xl sm:text-3xl border-b border-[var(--hairline)] pb-4">Listen</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {RECITER_VIDEOS.map((v) => (
            <a key={v.id} href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer" className="group block">
              <div className="n-media relative aspect-video overflow-hidden bg-[var(--surface)]">
                <img
                  src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-colors">
                  <Play className="w-10 h-10 text-white fill-current opacity-80" />
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg leading-snug group-hover:text-[var(--gold)]">{v.title}</h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                {v.type} · {v.date}
              </p>
            </a>
          ))}
        </div>
      </section>

      <CinemaFooter />
    </main>
  );
}
