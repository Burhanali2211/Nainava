import { photo } from "@/lib/photo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CinemaNav from "@/components/karbala/CinemaNav";
import RecitationHero from "@/components/karbala/RecitationHero";
import RecitationSearch from "@/components/karbala/RecitationSearch";
import Reveal from "@/components/karbala/Reveal";
import {
  PERSONALITIES,
  RECITATION_TYPES,
  getRecitations,
  isRecitationType,
} from "@/lib/recitations-data";

type Props = { params: Promise<{ type: string }> };

const HERO = {
  manqabat: {
    eyebrow: "Praise · Love · Wilayat",
    verse: {
      arabic: "قُل لَّا أَسْأَلُكُمْ عَلَيْهِ أَجْرًا إِلَّا الْمَوَدَّةَ فِي الْقُرْبَىٰ",
      translation: "Say: I ask of you no reward for it, except love for my near kin.",
      source: "Holy Quran 42:23",
    },
  },
  noha: {
    eyebrow: "Grief · Remembrance · Azadari",
    verse: {
      arabic: "إِنَّ لِقَتْلِ الْحُسَيْنِ حَرَارَةً فِي قُلُوبِ الْمُؤْمِنِينَ لَا تَبْرُدُ أَبَدًا",
      translation: "The killing of Husayn has lit a fire in the hearts of the believers that will never grow cold.",
      source: "The Prophet (ص) · Mustadrak al-Wasa’il",
    },
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(RECITATION_TYPES).map((type) => ({ type }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  if (!isRecitationType(params.type)) return {};
  const t = RECITATION_TYPES[params.type];
  return {
    title: `${t.label} of the Ahlul Bayt — Choose a Personality`,
    description: t.blurb,
    alternates: { canonical: `/recitation/${params.type}` },
  };
}

export default async function RecitationTypePage(props: Props) {
  const params = await props.params;
  const { type } = params;
  if (!isRecitationType(type)) notFound();
  const t = RECITATION_TYPES[type];
  const people = PERSONALITIES.map((p) => ({ ...p, count: getRecitations(type, p.code).length })).filter(
    (p) => p.count > 0
  );

  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-300">
      <CinemaNav />
      <RecitationHero
        image={t.image}
        urdu={t.urdu}
        title={t.label}
        description={`${t.blurb} Choose a personality to read their ${t.label}.`}
        {...HERO[type]}
        crumbs={[{ label: "Recitations", href: "/recitation" }, { label: t.label }]}
      />

      <RecitationSearch type={type}>
        <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-10 sm:py-16 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {people.map((p, i) => (
            <Reveal key={p.slug} delayMs={(i % 3) * 40}>
              <Link href={`/recitation/${type}/${p.slug}`} className="n-media group relative block aspect-[3/4] sm:aspect-[4/3] overflow-hidden bg-[var(--surface)]">
                <img {...photo(p.image, "(min-width: 1024px) 33vw, 100vw")} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                {/* Shade the two opposite corners that carry the names */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/75" />

                <p
                  dir="rtl"
                  className={`absolute top-0 right-0 max-w-[88%] px-3 sm:px-6 pt-2 sm:pt-4 font-urdu ${p.urdu.includes(" صلی ") ? "text-sm" : "text-lg"} sm:text-3xl text-[#E2BC68] leading-[2.2] sm:leading-[2.2] text-right [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]`}
                >
                  {p.urdu.split(" صلی ")[0]}
                  {/* The full salawat gets its own smaller line so it never runs into the English name */}
                  {p.urdu.includes(" صلی ") && (
                    <span className="block text-[10px] sm:text-lg leading-[2.4]">صلی {p.urdu.split(" صلی ")[1]}</span>
                  )}
                </p>

                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-6 text-[#F5EFE6] text-left">
                  <h2 className="font-display text-sm sm:text-2xl font-medium leading-snug">{p.name}</h2>
                  <span className="mt-2 flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#F5EFE6]/70">
                    <span aria-hidden className="h-px w-6 bg-[#D1A954]" />
                    {p.count} {t.label}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </section>
        <p className="pb-10 text-center text-[11px] uppercase tracking-[0.2em]">
          <Link href="/recitation/credits" className="text-[var(--muted)] hover:text-[var(--gold)]">
            Photo credits
          </Link>
        </p>
      </RecitationSearch>

    </main>
  );
}
